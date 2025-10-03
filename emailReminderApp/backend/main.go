package main

import (
	"fmt"
	"log"
	"os"
	"strconv"

	"email-reminder/models"
	"net/http"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
	"github.com/robfig/cron/v3"
	"gopkg.in/gomail.v2"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

var DB *gorm.DB

func ConnectDatabase() {
	host := os.Getenv("DB_HOST")
	user := os.Getenv("DB_USER")
	password := os.Getenv("DB_PASSWORD")
	dbname := os.Getenv("DB_NAME")
	port := os.Getenv("DB_PORT")

	dsn := fmt.Sprintf("host=%s user=%s password=%s dbname=%s port=%s sslmode=disable", host, user, password, dbname, port)
	db, err := gorm.Open(postgres.Open(dsn), &gorm.Config{})
	if err != nil {
		log.Fatalf("Failed to connect to database: %v", err)
	}
	DB = db
	log.Println("Database connection established")
}

func LoadEnv() {
	err := godotenv.Load()
	if err != nil {
		log.Println("No .env file found or failed to load .env")
	}
}

func SendEmail(to, subject, body string) error {
	smtpHost := os.Getenv("SMTP_HOST")
	smtpPort := os.Getenv("SMTP_PORT")
	smtpUser := os.Getenv("SMTP_USER")
	smtpPass := os.Getenv("SMTP_PASS")

	port, err := strconv.Atoi(smtpPort)
	if err != nil {
		return fmt.Errorf("Invalid SMTP_PORT: %v", err)
	}

	m := gomail.NewMessage()
	m.SetHeader("From", smtpUser)
	m.SetHeader("To", to)
	m.SetHeader("Subject", subject)
	m.SetBody("text/plain", body)

	d := gomail.NewDialer(smtpHost, port, smtpUser, smtpPass)
	return d.DialAndSend(m)
}

func StartScheduler() {
	c := cron.New()
	c.AddFunc("@every 1m", func() {
		var reminders []models.Reminder
		err := DB.Where("schedule_time <= ? AND is_sent = ?", time.Now(), false).Find(&reminders).Error
		if err != nil {
			log.Println("Scheduler DB error:", err)
			return
		}
		for _, r := range reminders {
			err := SendEmail(r.Email, r.Subject, r.Body)
			if err != nil {
				log.Printf("Failed to send email to %s: %v", r.Email, err)
				continue
			}
			DB.Model(&r).Update("is_sent", true)
			log.Printf("Email sent to %s (reminder ID: %d)", r.Email, r.ID)
		}
	})
	c.Start()
}

func main() {
	LoadEnv()
	ConnectDatabase()
	DB.AutoMigrate(&models.Reminder{})

	StartScheduler()

	r := gin.Default() // sudah termasuk logger middleware

	// Middleware CORS untuk development
	r.Use(func(c *gin.Context) {
		c.Writer.Header().Set("Access-Control-Allow-Origin", "*")
		c.Writer.Header().Set("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
		c.Writer.Header().Set("Access-Control-Allow-Headers", "Origin, Content-Type, Accept")
		if c.Request.Method == "OPTIONS" {
			c.AbortWithStatus(204)
			return
		}
		c.Next()
	})

	r.POST("/reminders", CreateReminder)
	r.GET("/reminders", GetReminders)

	r.Run(":8080")
}

func CreateReminder(c *gin.Context) {
	var input struct {
		Email        string    `json:"email" binding:"required,email"`
		Subject      string    `json:"subject" binding:"required"`
		Body         string    `json:"body" binding:"required"`
		ScheduleTime time.Time `json:"schedule_time" binding:"required"`
	}
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	reminder := models.Reminder{
		Email:        input.Email,
		Subject:      input.Subject,
		Body:         input.Body,
		ScheduleTime: input.ScheduleTime,
		IsSent:       false,
	}
	if err := DB.Create(&reminder).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, gin.H{"success": true, "reminder": reminder})
}

func GetReminders(c *gin.Context) {
	var reminders []models.Reminder
	if err := DB.Find(&reminders).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, reminders)
}

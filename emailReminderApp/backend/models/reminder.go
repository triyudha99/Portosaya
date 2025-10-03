package models

import (
	"time"
)

type Reminder struct {
	ID           uint      `gorm:"primaryKey" json:"id"`
	Email        string    `gorm:"type:varchar(255);not null" json:"email"`
	Subject      string    `gorm:"type:varchar(255);not null" json:"subject"`
	Body         string    `gorm:"type:text;not null" json:"body"`
	ScheduleTime time.Time `gorm:"not null" json:"schedule_time"`
	IsSent       bool      `gorm:"default:false" json:"is_sent"`
	CreatedAt    time.Time `gorm:"autoCreateTime" json:"created_at"`
} 
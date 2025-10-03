using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace CalculatorWeb.Pages;

public class IndexModel : PageModel
{
    [BindProperty]
    public double? Number1 { get; set; }
    [BindProperty]
    public double? Number2 { get; set; }
    [BindProperty]
    public string? Operation { get; set; }
    public double? Result { get; set; }
    public string? ErrorMessage { get; set; }

    public void OnGet() { }

    public void OnPost()
    {
        if (Number1 == null || Number2 == null || string.IsNullOrEmpty(Operation))
        {
            ErrorMessage = "Input tidak boleh kosong.";
            return;
        }
        try
        {
            switch (Operation)
            {
                case "add":
                    Result = Number1 + Number2;
                    break;
                case "sub":
                    Result = Number1 - Number2;
                    break;
                case "mul":
                    Result = Number1 * Number2;
                    break;
                case "div":
                    if (Number2 == 0)
                        throw new DivideByZeroException();
                    Result = Number1 / Number2;
                    break;
                default:
                    ErrorMessage = "Operasi tidak valid.";
                    break;
            }
        }
        catch (DivideByZeroException)
        {
            ErrorMessage = "Tidak dapat membagi dengan nol!";
        }
        catch
        {
            ErrorMessage = "Terjadi kesalahan perhitungan.";
        }
    }
}

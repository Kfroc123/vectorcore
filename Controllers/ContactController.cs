using System.Net.Mail;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using Vectorcore.Models;
using Vectorcore.Services;

namespace Vectorcore.Controllers;

[ApiController]
[Route("api/contact")]
public sealed class ContactController : ControllerBase
{
    private readonly IEmailSender _emailSender;
    private readonly ILogger<ContactController> _logger;

    public ContactController(IEmailSender emailSender, ILogger<ContactController> logger)
    {
        _emailSender = emailSender;
        _logger = logger;
    }

    [HttpPost]
    [EnableRateLimiting("contact-form")]
    public async Task<IActionResult> Send(ContactRequest request, CancellationToken cancellationToken)
    {
        try
        {
            await _emailSender.SendContactMessageAsync(request, cancellationToken);

            return Ok(new
            {
                message = "Thanks for reaching out. Vector Core will reply shortly."
            });
        }
        catch (InvalidOperationException exception)
        {
            _logger.LogError(exception, "Contact email service is not configured correctly.");

            return Problem(
                title: "Email service unavailable",
                detail: "The contact email service is not configured yet.",
                statusCode: StatusCodes.Status503ServiceUnavailable);
        }
        catch (SmtpException exception)
        {
            _logger.LogError(exception, "SMTP delivery failed for contact form submission from {Email}.", request.Email);

            return Problem(
                title: "Email delivery failed",
                detail: "We could not send your message right now. Please email vectorcoree@gmail.com directly.",
                statusCode: StatusCodes.Status502BadGateway);
        }
    }
}

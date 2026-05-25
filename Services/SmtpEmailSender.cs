using System.Net;
using System.Net.Mail;
using System.Text;
using Microsoft.Extensions.Options;
using Vectorcore.Models;

namespace Vectorcore.Services;

public sealed class SmtpEmailSender : IEmailSender
{
    private readonly EmailSettings _settings;
    private readonly ILogger<SmtpEmailSender> _logger;

    public SmtpEmailSender(IOptions<EmailSettings> options, ILogger<SmtpEmailSender> logger)
    {
        _settings = options.Value;
        _logger = logger;
    }

    public async Task SendContactMessageAsync(ContactRequest request, CancellationToken cancellationToken)
    {
        ValidateSettings();

        using var message = CreateMailMessage(request);
        using var client = new SmtpClient(_settings.Smtp.Host, _settings.Smtp.Port)
        {
            DeliveryMethod = SmtpDeliveryMethod.Network,
            EnableSsl = _settings.Smtp.UseSsl,
            UseDefaultCredentials = false,
            Credentials = new NetworkCredential(_settings.Smtp.UserName, _settings.Smtp.Password)
        };

        await client.SendMailAsync(message, cancellationToken);

        _logger.LogInformation(
            "Contact message sent from {CustomerEmail} to {CompanyEmail}.",
            request.Email,
            _settings.CompanyAddress);
    }

    private MailMessage CreateMailMessage(ContactRequest request)
    {
        var fromAddress = _settings.FromAddress.Trim();
        var companyAddress = _settings.CompanyAddress.Trim();
        var customerName = request.Name.Trim();
        var customerEmail = request.Email.Trim();
        var subject = string.IsNullOrWhiteSpace(request.Subject)
            ? "New website enquiry"
            : request.Subject.Trim();

        var message = new MailMessage
        {
            From = new MailAddress(fromAddress, _settings.FromName),
            Subject = $"{_settings.SubjectPrefix} {subject}".Trim(),
            Body = BuildPlainTextBody(request),
            IsBodyHtml = false
        };

        message.To.Add(new MailAddress(companyAddress));
        message.ReplyToList.Add(new MailAddress(customerEmail, customerName));
        message.Headers.Add("X-VectorCore-Source", "Website contact form");
        message.AlternateViews.Add(AlternateView.CreateAlternateViewFromString(
            BuildHtmlBody(request),
            Encoding.UTF8,
            "text/html"));

        return message;
    }

    private void ValidateSettings()
    {
        if (string.IsNullOrWhiteSpace(_settings.CompanyAddress))
        {
            throw new InvalidOperationException("Email:CompanyAddress must be configured.");
        }

        if (string.IsNullOrWhiteSpace(_settings.FromAddress))
        {
            throw new InvalidOperationException("Email:FromAddress must be configured.");
        }

        if (string.IsNullOrWhiteSpace(_settings.Smtp.Host))
        {
            throw new InvalidOperationException("Email:Smtp:Host must be configured.");
        }

        if (_settings.Smtp.Port <= 0)
        {
            throw new InvalidOperationException("Email:Smtp:Port must be greater than zero.");
        }

        if (string.IsNullOrWhiteSpace(_settings.Smtp.UserName) ||
            string.IsNullOrWhiteSpace(_settings.Smtp.Password))
        {
            throw new InvalidOperationException("Email SMTP username and password must be configured.");
        }
    }

    private static string BuildPlainTextBody(ContactRequest request)
    {
        var builder = new StringBuilder();

        builder.AppendLine("New Vector Core website enquiry");
        builder.AppendLine();
        AppendIfPresent(builder, "Name", request.Name);
        AppendIfPresent(builder, "Email", request.Email);
        AppendIfPresent(builder, "Phone", request.Phone);
        AppendIfPresent(builder, "Company", request.Company);
        AppendIfPresent(builder, "Service", request.Service);
        AppendIfPresent(builder, "Budget", request.Budget);
        AppendIfPresent(builder, "Timeline", request.Timeline);
        AppendIfPresent(builder, "Source URL", request.SourceUrl);
        builder.AppendLine();
        builder.AppendLine("Message:");
        builder.AppendLine(request.Message.Trim());

        return builder.ToString();
    }

    private static string BuildHtmlBody(ContactRequest request)
    {
        var details = new[]
        {
            DetailRow("Name", request.Name),
            DetailRow("Email", request.Email),
            DetailRow("Phone", request.Phone),
            DetailRow("Company", request.Company),
            DetailRow("Service", request.Service),
            DetailRow("Budget", request.Budget),
            DetailRow("Timeline", request.Timeline),
            DetailRow("Source URL", request.SourceUrl)
        };

        var rows = string.Join(Environment.NewLine, details.Where(row => row.Length > 0));
        var message = WebUtility.HtmlEncode(request.Message.Trim()).Replace(Environment.NewLine, "<br>");

        return $"""
            <!doctype html>
            <html>
            <body style="font-family: Arial, sans-serif; color: #102033; line-height: 1.55;">
                <h2 style="color: #001428;">New Vector Core website enquiry</h2>
                <table style="border-collapse: collapse; width: 100%; max-width: 640px;">
                    {rows}
                </table>
                <h3 style="margin-top: 24px; color: #001428;">Message</h3>
                <p>{message}</p>
            </body>
            </html>
            """;
    }

    private static void AppendIfPresent(StringBuilder builder, string label, string? value)
    {
        if (!string.IsNullOrWhiteSpace(value))
        {
            builder.AppendLine($"{label}: {value.Trim()}");
        }
    }

    private static string DetailRow(string label, string? value)
    {
        if (string.IsNullOrWhiteSpace(value))
        {
            return string.Empty;
        }

        return $"""
            <tr>
                <td style="padding: 8px 12px; border: 1px solid #dbe7f3; font-weight: 700;">{WebUtility.HtmlEncode(label)}</td>
                <td style="padding: 8px 12px; border: 1px solid #dbe7f3;">{WebUtility.HtmlEncode(value.Trim())}</td>
            </tr>
            """;
    }
}

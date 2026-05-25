namespace Vectorcore.Services;

public sealed class EmailSettings
{
    public string CompanyAddress { get; set; } = "vectorcoree@gmail.com";

    public string FromAddress { get; set; } = string.Empty;

    public string FromName { get; set; } = "Vector Core Website";

    public string SubjectPrefix { get; set; } = "[Vector Core]";

    public SmtpSettings Smtp { get; set; } = new();
}

public sealed class SmtpSettings
{
    public string Host { get; set; } = string.Empty;

    public int Port { get; set; } = 587;

    public bool UseSsl { get; set; } = true;

    public string UserName { get; set; } = string.Empty;

    public string Password { get; set; } = string.Empty;
}

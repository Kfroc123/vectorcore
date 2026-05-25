using Vectorcore.Models;

namespace Vectorcore.Services;

public interface IEmailSender
{
    Task SendContactMessageAsync(ContactRequest request, CancellationToken cancellationToken);
}

using System.ComponentModel.DataAnnotations;

namespace Vectorcore.Models;

public sealed class ContactRequest
{
    [Required]
    [StringLength(100, MinimumLength = 2)]
    public string Name { get; init; } = string.Empty;

    [Required]
    [EmailAddress]
    [StringLength(254)]
    public string Email { get; init; } = string.Empty;

    [StringLength(80)]
    public string? Phone { get; init; }

    [StringLength(100)]
    public string? Company { get; init; }

    [StringLength(120)]
    public string? Service { get; init; }

    [StringLength(120)]
    public string? Budget { get; init; }

    [StringLength(120)]
    public string? Timeline { get; init; }

    [StringLength(150)]
    public string? Subject { get; init; }

    [Required]
    [StringLength(4000, MinimumLength = 3)]
    public string Message { get; init; } = string.Empty;

    [StringLength(300)]
    public string? SourceUrl { get; init; }
}

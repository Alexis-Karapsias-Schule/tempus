using Tempus.Core;
using Xunit;

namespace Tempus.Core.Tests;

/// <summary>UT-LO: Lohnregeln F19/F20 (Risiko R2), inklusive Abnahmebeispiel und Rundung.</summary>
public class LohnTests
{
    static LohnEingabe Stunden(decimal ansatz, decimal zulagen = 0, decimal weitere = 0, decimal korrektur = 0) =>
        new("Engineering AG", "Stundenlohn", ansatz, korrektur, zulagen, 0, 0, 0, 0, weitere, "", false);

    [Fact(DisplayName = "UT-LO-01 Abnahmebeispiel F21: 7 h 30 + 30 min Gutschrift à CHF 30 → 240.00, Auszahlung 225.00")]
    public void Abnahmebeispiel()
    {
        var b = Lohn.Berechne(Stunden(30m, zulagen: 20m, weitere: 35m), 450 + 30);
        Assert.Equal(240.00m, b.Basis);
        Assert.Equal(260.00m, b.Brutto);
        Assert.Equal(35.00m, b.Abzuege);
        Assert.Equal(225.00m, b.Netto);
    }

    [Theory(DisplayName = "UT-LO-02 Grundlohn wird einmal kaufmännisch auf Rappen gerundet")]
    [InlineData(0.30, 5, 0.03)]     // 0.025 → 0.03 (Mittelwert rundet weg von null)
    [InlineData(33.33, 1, 0.56)]    // 0.5555 → 0.56
    [InlineData(25.10, 7, 2.93)]    // 2.92833 → 2.93
    [InlineData(25.10, 2, 0.84)]    // 0.83666 → 0.84
    [InlineData(28.00, 10080, 4704.00)]
    public void Rundung(double ansatz, int minuten, double erwartet) =>
        Assert.Equal((decimal)erwartet, Lohn.Berechne(Stunden((decimal)ansatz), minuten).Basis);

    [Fact(DisplayName = "UT-LO-03 Monatslohn gilt unabhängig von den Minuten")]
    public void Monatslohn()
    {
        var x = new LohnEingabe("AG", "Monatslohn", 5200m, -260m, 100m, 300m, 200m, 50m, 0m, 0m, "", false);
        var b = Lohn.Berechne(x, 1234);
        Assert.Equal(5200m, b.Basis); Assert.Equal(5040m, b.Brutto); Assert.Equal(550m, b.Abzuege); Assert.Equal(4490m, b.Netto);
    }

    [Theory(DisplayName = "UT-LO-04 Grenzwerte Geldbeträge: höchstens 1 Mio., zwei Dezimalstellen, nur Korrektur negativ")]
    [InlineData(1000000.00, true)]
    [InlineData(1000000.01, false)]
    [InlineData(10.555, false)]
    [InlineData(-0.01, false)]
    public void Grenzwerte_Ansatz(double ansatz, bool gueltig)
    {
        var x = new LohnEingabe("AG", "Monatslohn", (decimal)ansatz, 0, 0, 0, 0, 0, 0, 0, "", false);
        if (gueltig) Assert.Equal((decimal)ansatz, Lohn.Berechne(x, 0).Basis);
        else Assert.Contains("Geldbetrag", Assert.Throws<Fachfehler>(() => Lohn.Berechne(x, 0)).Message);
    }

    [Fact(DisplayName = "UT-LO-05 Negative Korrektur ist erlaubt, negativer Bruttolohn nicht")]
    public void Korrektur()
    {
        Assert.Equal(0m, Lohn.Berechne(Stunden(30m, korrektur: -240m), 480).Brutto);
        Assert.Throws<Fachfehler>(() => Lohn.Berechne(Stunden(30m, korrektur: -240.01m), 480));
    }

    [Fact(DisplayName = "UT-LO-06 Abzüge über Brutto werden abgewiesen, Netto 0 ist zulässig")]
    public void Abzuege()
    {
        Assert.Equal(0m, Lohn.Berechne(Stunden(30m, weitere: 240m), 480).Netto);
        Assert.Contains("übersteigen", Assert.Throws<Fachfehler>(() => Lohn.Berechne(Stunden(30m, weitere: 240.01m), 480)).Message);
    }

    [Fact(DisplayName = "UT-LO-07 Unbekanntes Lohnmodell wird abgewiesen")]
    public void Modell() =>
        Assert.Contains("Lohnmodell", Assert.Throws<Fachfehler>(() => Lohn.Berechne(new LohnEingabe("AG", "Akkord", 1, 0, 0, 0, 0, 0, 0, 0, "", false), 0)).Message);
}

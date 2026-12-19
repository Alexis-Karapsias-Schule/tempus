using Tempus.Core;
using Xunit;

namespace Tempus.Core.Tests;

/// <summary>UT-AZ: Regeln F02, F06, F08, F11 (Risiko R1/R2), Äquivalenzklassen und Grenzwerte.</summary>
public class ArbeitszeitTests
{
    [Fact(DisplayName = "UT-AZ-01 F06: 08:00–12:30 mit 30 min Pause ergibt 240 Arbeitsminuten")]
    public void Abnahmebeispiel_F06() =>
        Assert.Equal(240, Arbeitszeit.Netto(Arbeitszeit.Minute("08:00"), Arbeitszeit.Minute("12:30", true), 30));

    [Theory(DisplayName = "UT-AZ-02 Gültige Grenzwerte für Beginn/Ende/Pause")]
    [InlineData("00:00", "00:01", 0, 1)]      // kürzeste Buchung
    [InlineData("00:00", "24:00", 0, 1440)]   // ganzer Tag, 24:00 als Ende
    [InlineData("23:59", "24:00", 0, 1)]      // letzte Minute
    [InlineData("08:00", "09:00", 59, 1)]     // Pause eine Minute kürzer als Anwesenheit
    public void Gueltige_Grenzwerte(string von, string bis, int pause, int erwartet) =>
        Assert.Equal(erwartet, Arbeitszeit.Netto(Arbeitszeit.Minute(von), Arbeitszeit.Minute(bis, true), pause));

    [Theory(DisplayName = "UT-AZ-03 Ungültige Zeitspannen werden mit verständlicher Meldung abgewiesen")]
    [InlineData(600, 540, 0, "Ende muss am selben Tag nach dem Beginn")]
    [InlineData(600, 600, 0, "Ende muss am selben Tag nach dem Beginn")]
    [InlineData(480, 540, 60, "Pause muss kürzer")]
    [InlineData(480, 540, -1, "Pause muss kürzer")]
    [InlineData(-1, 60, 0, "Ende muss am selben Tag")]
    [InlineData(0, 1441, 0, "Ende muss am selben Tag")]
    public void Ungueltige_Zeitspannen(int von, int bis, int pause, string meldung)
    {
        var ex = Assert.Throws<Fachfehler>(() => Arbeitszeit.Netto(von, bis, pause));
        Assert.Contains(meldung, ex.Message);
    }

    [Theory(DisplayName = "UT-AZ-04 Zeitformat HH:mm, 24:00 nur als Ende")]
    [InlineData("24:00", false)]
    [InlineData("8:00", false)]
    [InlineData("25:00", false)]
    [InlineData("12:60", false)]
    [InlineData("", false)]
    [InlineData(null, false)]
    [InlineData("24:00", true)]
    public void Zeitformat(string? text, bool tagesende)
    {
        if (text == "24:00" && tagesende) { Assert.Equal(1440, Arbeitszeit.Minute(text, true)); return; }
        var ex = Assert.Throws<Fachfehler>(() => Arbeitszeit.Minute(text, tagesende));
        Assert.Contains("HH:mm", ex.Message);
    }

    [Theory(DisplayName = "UT-AZ-05 Datum zwischen 2000 und 2099, Kalenderdatum gültig")]
    [InlineData("2000-01-01", true)]
    [InlineData("2099-12-31", true)]
    [InlineData("1999-12-31", false)]
    [InlineData("2100-01-01", false)]
    [InlineData("2026-02-29", false)]
    [InlineData("2028-02-29", true)]
    [InlineData("19.12.2026", false)]
    public void Datum(string text, bool gueltig)
    {
        if (gueltig) Assert.Equal(text, Arbeitszeit.Datum(text).Iso());
        else Assert.Throws<Fachfehler>(() => Arbeitszeit.Datum(text));
    }

    [Fact(DisplayName = "UT-AZ-06 Abnahmebeispiel F11: 8 h Plan, keine Arbeit, Ferien → Gutschrift 8 h, Differenz 0")]
    public void Ferien_Abnahmebeispiel()
    {
        var w = Arbeitszeit.Berechne(480, 0, "Ferien");
        Assert.Equal((480, 480, 0, 480, 0), (w.Plan, w.Soll, w.Arbeit, w.Gutschrift, w.Differenz));
    }

    [Fact(DisplayName = "UT-AZ-07 Abnahmebeispiel F11: 8 h Plan, Gleitzeitabbau → Differenz −8 h")]
    public void Gleitzeitabbau_Abnahmebeispiel()
    {
        var w = Arbeitszeit.Berechne(480, 0, "Gleitzeitabbau");
        Assert.Equal((480, 0, -480), (w.Soll, w.Gutschrift, w.Differenz));
    }

    [Theory(DisplayName = "UT-AZ-08 Abwesenheitsarten: Soll und Gutschrift je Art")]
    [InlineData(null, 480, 0, -480)]
    [InlineData("Krankheit", 480, 480, 0)]
    [InlineData("Unbezahlter Urlaub", 0, 0, 0)]
    [InlineData("Sabbatical", 0, 0, 0)]
    public void Abwesenheitsarten(string? art, int soll, int gutschrift, int differenz)
    {
        var w = Arbeitszeit.Berechne(480, 0, art);
        Assert.Equal((soll, gutschrift, differenz), (w.Soll, w.Gutschrift, w.Differenz));
    }

    [Fact(DisplayName = "UT-AZ-09 Teilzeit: Arbeit an planfreiem Tag erhöht den Saldo")]
    public void Planfreier_Tag()
    {
        var w = Arbeitszeit.Berechne(0, 120, null);
        Assert.Equal(120, w.Differenz);
    }

    [Fact(DisplayName = "UT-AZ-10 Teilzeit 60 %: Woche Mo/Di/Do à 8 h, 30 h gearbeitet → Wochensaldo +6 h")]
    public void Teilzeitwoche()
    {
        int[] plan = [480, 480, 0, 480, 0, 0, 0];
        int[] arbeit = [540, 480, 120, 660, 0, 0, 0];
        int saldo = plan.Select((p, i) => Arbeitszeit.Berechne(p, arbeit[i], null).Differenz).Sum();
        Assert.Equal(1440, plan.Sum());
        Assert.Equal(1440m / Arbeitszeit.VollzeitWoche, 0.6m);
        Assert.Equal(360, saldo);
    }

    [Fact(DisplayName = "UT-AZ-11 Ferien an planfreiem Tag geben keine Gutschrift")]
    public void Ferien_planfrei() => Assert.Equal(0, Arbeitszeit.Berechne(0, 0, "Ferien").Gutschrift);

    [Theory(DisplayName = "UT-AZ-12 Wochentag: Montag = 0 … Sonntag = 6")]
    [InlineData("2026-11-30", 0)]
    [InlineData("2026-12-06", 6)]
    [InlineData("2026-12-19", 5)]
    public void Wochentag(string tag, int index) => Assert.Equal(index, Arbeitszeit.Wochentag(DateOnly.Parse(tag)));
}

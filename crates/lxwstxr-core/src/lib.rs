//! Pure-Rust discography, setlist, and BPM/pitch calculator for the @lxwstxr landing page.

pub const ARTIST_NAME: &str = "LXWSTXR";
pub const HANDLE: &str = "@lxwstxr";
pub const LABEL: &str = "Afterdark Music Group";
pub const TAGLINE: &str =
    "Dark, bass-heavy phonk tracks built for night drives, gym sessions, and late-night headphone vibes.";
pub const CHANNEL_ID: &str = "UCRKd9uXPIi6UcS1FI3HFH6A";
pub const YOUTUBE_URL: &str = "https://youtube.com/@lxwstxr";
pub const SPOTIFY_URL: &str = "https://open.spotify.com/artist/3WnkOAHWSYllipkK2mqxsR";
pub const TIKTOK_URL: &str = "https://tiktok.com/@lxwstxr.official";
pub const INSTAGRAM_URL: &str = "https://instagram.com/lxwstxrr";
pub const BUSINESS_EMAIL: &str = "business@afterdarkmusic.net";
pub const COPYRIGHT_EMAIL: &str = "copyright@afterdarkmusic.net";

pub const CATEGORIES: &[&str] = &["All", "Ultra Slowed", "Brazilian Funk", "Tutorials"];

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct TrackEntry {
    pub id: u32,
    pub video_id: &'static str,
    pub title: &'static str,
    pub category: &'static str,
    pub published: &'static str,
    pub duration_secs: u32,
    pub bpm: u16,
    pub summary: &'static str,
}

pub const TRACKS: &[TrackEntry] = &[
    TrackEntry {
        id: 1,
        video_id: "TvgqdbxJoP0",
        title: "LXWSTXR - VLADA FUNK 2.0 (Ultra Slowed) [Official Music]",
        category: "Ultra Slowed",
        published: "2026-07-07",
        duration_secs: 142,
        bpm: 128,
        summary: "126k+ views — Ultra Slowed dark Brazilian funk built for midnight drives.",
    },
    TrackEntry {
        id: 2,
        video_id: "YerP2uUUYJg",
        title: "LXWSTXR - MONTAGEM CAVEIRA (Ultra Slowed) [Official Music]",
        category: "Ultra Slowed",
        published: "2026-07-08",
        duration_secs: 136,
        bpm: 122,
        summary: "26k+ views — Heavy distorted 808s and eerie ultra-slowed phonk atmosphere.",
    },
    TrackEntry {
        id: 3,
        video_id: "d8Rb7EK59Z0",
        title: "LXWSTXR - VLADA FUNK (Ultra Slowed) [Official Music]",
        category: "Ultra Slowed",
        published: "2026-07-09",
        duration_secs: 138,
        bpm: 126,
        summary: "15k+ views — Signature VLADA FUNK bassline slowed to late-night tempo.",
    },
    TrackEntry {
        id: 4,
        video_id: "GKEAVHi3SE8",
        title: "LXWSTXR - MONTAGEM MUEVE LA (Original / Slowed / Sped Up)",
        category: "Brazilian Funk",
        published: "2025-07-05",
        duration_secs: 285,
        bpm: 132,
        summary: "233k+ views — Viral Brazilian funk release with Original, Slowed & Sped Up cuts.",
    },
    TrackEntry {
        id: 5,
        video_id: "LoNe8UWp3SM",
        title: "LXWSTXR - PASSO BEM LENTO (Original / Slowed / Sped Up)",
        category: "Brazilian Funk",
        published: "2025-07-06",
        duration_secs: 274,
        bpm: 130,
        summary: "24k+ views — Full 3-speed phonk/funk pack for edits and gym sessions.",
    },
    TrackEntry {
        id: 6,
        video_id: "XyzHBiC354w",
        title: "LXWSTXR - GODFUNK (Original / Slowed / Sped Up)",
        category: "Brazilian Funk",
        published: "2025-07-04",
        duration_secs: 268,
        bpm: 136,
        summary: "23k+ views — Aggressive high-energy Brazilian funk and drift phonk anthem.",
    },
    TrackEntry {
        id: 7,
        video_id: "cVqsb92g70c",
        title: "LXWSTXR, Ashris & KAXCOTA - MONTAGEM QUENTE (Official Music)",
        category: "Brazilian Funk",
        published: "2026-06-12",
        duration_secs: 124,
        bpm: 134,
        summary: "Collaborative Afterdark Music Group banger with Ashris & KAXCOTA.",
    },
    TrackEntry {
        id: 8,
        video_id: "eS3FDxAOSdk",
        title: "How I Made 'VLADA FUNK' (Phonk Tutorial) | LXWSTXR",
        category: "Tutorials",
        published: "2025-07-11",
        duration_secs: 540,
        bpm: 130,
        summary: "12k+ views — Studio breakdown of the sound design and 808s behind VLADA FUNK.",
    },
];

/// Filters tracks by category ("All" or empty returns all) and case-insensitive substring query.
pub fn filter_tracks(category: &str, query: &str) -> Vec<&'static TrackEntry> {
    let q = query.trim().to_ascii_lowercase();
    TRACKS
        .iter()
        .filter(|t| {
            let cat_ok = category.is_empty()
                || category.eq_ignore_ascii_case("all")
                || t.category.eq_ignore_ascii_case(category);
            if !cat_ok {
                return false;
            }
            if q.is_empty() {
                return true;
            }
            t.title.to_ascii_lowercase().contains(&q)
                || t.category.to_ascii_lowercase().contains(&q)
                || t.summary.to_ascii_lowercase().contains(&q)
        })
        .collect()
}

fn esc(s: &str) -> String {
    s.replace('\\', "\\\\").replace('"', "\\\"")
}

/// Returns a JSON array of matching tracks.
pub fn tracks_json(category: &str, query: &str) -> String {
    let rows: Vec<String> = filter_tracks(category, query)
        .iter()
        .map(|t| {
            format!(
                "{{\"id\":{},\"video_id\":\"{}\",\"title\":\"{}\",\"category\":\"{}\",\
                 \"published\":\"{}\",\"duration_secs\":{},\"bpm\":{},\"summary\":\"{}\"}}",
                t.id,
                esc(t.video_id),
                esc(t.title),
                esc(t.category),
                esc(t.published),
                t.duration_secs,
                t.bpm,
                esc(t.summary)
            )
        })
        .collect();
    format!("[{}]", rows.join(","))
}

/// Deduplicates valid track IDs and returns `(count, total_secs, avg_bpm)`.
pub fn setlist_summary(ids_csv: &str) -> (usize, u32, u16) {
    let mut seen: Vec<u32> = Vec::new();
    let mut total_secs: u32 = 0;
    let mut bpm_sum: u32 = 0;

    for part in ids_csv.split(',') {
        if let Ok(id) = part.trim().parse::<u32>() {
            if !seen.contains(&id) {
                if let Some(track) = TRACKS.iter().find(|t| t.id == id) {
                    seen.push(id);
                    total_secs += track.duration_secs;
                    bpm_sum += u32::from(track.bpm);
                }
            }
        }
    }
    let count = seen.len();
    let avg_bpm = if count == 0 {
        0
    } else {
        (bpm_sum / count as u32) as u16
    };
    (count, total_secs, avg_bpm)
}

/// Returns `{"count":N,"total_secs":S,"avg_bpm":B}` for the given comma-separated track IDs.
pub fn setlist_summary_json(ids_csv: &str) -> String {
    let (count, total_secs, avg_bpm) = setlist_summary(ids_csv);
    format!("{{\"count\":{count},\"total_secs\":{total_secs},\"avg_bpm\":{avg_bpm}}}")
}

/// Computes `(rate, effective_bpm, semitones)` for a given base BPM and speed preset.
pub fn speed_preset(base_bpm: u16, mode: &str) -> (f64, f64, f64) {
    let rate = match mode.trim().to_ascii_lowercase().as_str() {
        "ultra_slowed" => 0.78,
        "slowed" => 0.85,
        "sped_up" => 1.18,
        "nightcore" => 1.25,
        _ => 1.00,
    };
    let effective_bpm = f64::from(base_bpm) * rate;
    let semitones = 12.0 * rate.log2();
    (rate, effective_bpm, semitones)
}

/// Returns speed preset calculation as JSON.
pub fn speed_preset_json(base_bpm: u16, mode: &str) -> String {
    let (rate, effective_bpm, semitones) = speed_preset(base_bpm, mode);
    format!(
        "{{\"mode\":\"{}\",\"rate\":{:.2},\"effective_bpm\":{:.1},\"semitones\":{:.1}}}",
        esc(mode),
        rate,
        effective_bpm,
        semitones
    )
}

/// Returns the category filter list as a JSON array.
pub fn categories_json() -> String {
    let rows: Vec<String> = CATEGORIES
        .iter()
        .map(|c| format!("\"{}\"", esc(c)))
        .collect();
    format!("[{}]", rows.join(","))
}

/// Returns the available speed presets as a JSON array.
pub fn speed_presets_json() -> String {
    "[{\"id\":\"ultra_slowed\",\"label\":\"Ultra Slowed\",\"rate\":0.78},\
      {\"id\":\"slowed\",\"label\":\"Slowed\",\"rate\":0.85},\
      {\"id\":\"original\",\"label\":\"Original\",\"rate\":1.00},\
      {\"id\":\"sped_up\",\"label\":\"Sped Up\",\"rate\":1.18},\
      {\"id\":\"nightcore\",\"label\":\"Nightcore\",\"rate\":1.25}]"
        .to_string()
}

/// Maps viewport width in CSS pixels to a responsive screen tier.
pub fn viewport_tier(width: u32) -> &'static str {
    match width {
        0..=379 => "xs",
        380..=767 => "mobile",
        768..=1023 => "tablet",
        1024..=1599 => "desktop",
        _ => "ultrawide",
    }
}

/// Returns artist, streaming, and licensing metadata as JSON.
pub fn artist_meta_json() -> String {
    format!(
        "{{\"name\":\"{}\",\"handle\":\"{}\",\"label\":\"{}\",\"tagline\":\"{}\",\
         \"channel_id\":\"{}\",\"youtube\":\"{}\",\"spotify\":\"{}\",\"tiktok\":\"{}\",\
         \"instagram\":\"{}\",\"business\":\"{}\",\"copyright\":\"{}\"}}",
        esc(ARTIST_NAME),
        esc(HANDLE),
        esc(LABEL),
        esc(TAGLINE),
        esc(CHANNEL_ID),
        esc(YOUTUBE_URL),
        esc(SPOTIFY_URL),
        esc(TIKTOK_URL),
        esc(INSTAGRAM_URL),
        esc(BUSINESS_EMAIL),
        esc(COPYRIGHT_EMAIL)
    )
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn all_tracks_returned_for_all_or_empty() {
        assert_eq!(filter_tracks("All", "").len(), TRACKS.len());
        assert_eq!(filter_tracks("", "").len(), TRACKS.len());
    }

    #[test]
    fn category_and_search_filter_case_insensitive() {
        assert_eq!(filter_tracks("ultra slowed", "").len(), 3);
        assert_eq!(filter_tracks("BRAZILIAN FUNK", "").len(), 4);
        assert_eq!(filter_tracks("Tutorials", "").len(), 1);
        assert_eq!(filter_tracks("All", "vlada").len(), 3);
        assert_eq!(filter_tracks("Brazilian Funk", "mueve").len(), 1);
        assert!(filter_tracks("Tutorials", "caveira").is_empty());
    }

    #[test]
    fn track_ids_are_unique() {
        for t in TRACKS {
            assert_eq!(TRACKS.iter().filter(|x| x.id == t.id).count(), 1);
            assert_eq!(
                TRACKS.iter().filter(|x| x.video_id == t.video_id).count(),
                1
            );
        }
    }

    #[test]
    fn setlist_deduplicates_and_averages_bpm() {
        assert_eq!(setlist_summary("1, 4, 1, 999, bad"), (2, 427, 130));
        assert_eq!(setlist_summary(""), (0, 0, 0));
        assert_eq!(
            setlist_summary_json("2,3"),
            "{\"count\":2,\"total_secs\":274,\"avg_bpm\":124}"
        );
    }

    #[test]
    fn speed_preset_computes_bpm_and_semitones() {
        let (rate, bpm, semi) = speed_preset(128, "ultra_slowed");
        assert!((rate - 0.78).abs() < 1e-6);
        assert!((bpm - 99.84).abs() < 1e-6);
        assert!(semi < -4.0);
        let j = speed_preset_json(100, "original");
        assert!(j.contains("\"effective_bpm\":100.0"));
    }

    #[test]
    fn tracks_json_is_valid_shape_and_escaped() {
        let j = tracks_json("Tutorials", "vlada");
        assert!(j.starts_with('[') && j.ends_with(']'));
        assert!(j.contains("\"video_id\":\"eS3FDxAOSdk\""));
        assert_eq!(tracks_json("Unknown", ""), "[]");
    }

    #[test]
    fn artist_metadata_urls_are_verified() {
        let meta = artist_meta_json();
        assert!(meta.contains("@lxwstxr"));
        assert!(meta.contains("UCRKd9uXPIi6UcS1FI3HFH6A"));
        assert!(YOUTUBE_URL.starts_with("https://youtube.com/@lxwstxr"));
        assert!(SPOTIFY_URL.contains("open.spotify.com/artist/"));
        assert!(BUSINESS_EMAIL.contains("afterdarkmusic.net"));
    }

    #[test]
    fn categories_presets_and_viewport_tiers_work() {
        let cats = categories_json();
        assert!(cats.starts_with('[') && cats.contains("Ultra Slowed"));
        let presets = speed_presets_json();
        assert!(presets.contains("ultra_slowed") && presets.contains("nightcore"));
        assert_eq!(viewport_tier(320), "xs");
        assert_eq!(viewport_tier(390), "mobile");
        assert_eq!(viewport_tier(768), "tablet");
        assert_eq!(viewport_tier(1440), "desktop");
        assert_eq!(viewport_tier(2560), "ultrawide");
    }
}

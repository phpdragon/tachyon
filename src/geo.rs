//! Pure geographic metadata helpers shared by the store and config compiler.

/// Extract the first two consecutive Unicode regional-indicator symbols as an ISO country code.
pub(crate) fn extract_flag_emoji_country_code(label: &str) -> String {
    let mut previous = None;
    for ch in label.chars() {
        if let Some(first) = previous {
            let c0 = first as u32;
            let c1 = ch as u32;
            if (0x1F1E6..=0x1F1FF).contains(&c0) && (0x1F1E6..=0x1F1FF).contains(&c1) {
                let a = (b'A' + (c0 - 0x1F1E6) as u8) as char;
                let b = (b'A' + (c1 - 0x1F1E6) as u8) as char;
                return format!("{a}{b}");
            }
        }
        previous = Some(ch);
    }
    String::new()
}

/// Detect a two-letter ISO country code from a flag emoji, Russian/English country or city name,
/// or a standalone ISO token.
pub fn detect_country_code(label: &str) -> String {
    // 1. Decode any Unicode regional indicator symbol pair (U+1F1E6..=U+1F1FF).
    let flag_cc = extract_flag_emoji_country_code(label);
    if !flag_cc.is_empty() {
        return flag_cc;
    }

    // 2. Check Russian, English, and Chinese country names and common city aliases.
    let lower = label.to_lowercase();
    for (kw, cc) in [
        ("нидерланды", "NL"),
        ("netherlands", "NL"),
        ("holland", "NL"),
        ("荷兰", "NL"),
        ("荷蘭", "NL"),
        ("阿姆斯特丹", "NL"),
        ("германия", "DE"),
        ("germany", "DE"),
        ("frankfurt", "DE"),
        ("德国", "DE"),
        ("德國", "DE"),
        ("法兰克福", "DE"),
        ("法蘭克福", "DE"),
        ("финляндия", "FI"),
        ("finland", "FI"),
        ("helsinki", "FI"),
        ("芬兰", "FI"),
        ("芬蘭", "FI"),
        ("швеция", "SE"),
        ("sweden", "SE"),
        ("stockholm", "SE"),
        ("瑞典", "SE"),
        ("эстония", "EE"),
        ("estonia", "EE"),
        ("латвия", "LV"),
        ("latvia", "LV"),
        ("литва", "LT"),
        ("lithuania", "LT"),
        ("польша", "PL"),
        ("poland", "PL"),
        ("warsaw", "PL"),
        ("波兰", "PL"),
        ("波蘭", "PL"),
        ("франция", "FR"),
        ("france", "FR"),
        ("paris", "FR"),
        ("法国", "FR"),
        ("法國", "FR"),
        ("巴黎", "FR"),
        ("великобритания", "GB"),
        ("англия", "GB"),
        ("united kingdom", "GB"),
        ("london", "GB"),
        ("英国", "GB"),
        ("英國", "GB"),
        ("伦敦", "GB"),
        ("倫敦", "GB"),
        ("сша", "US"),
        ("usa", "US"),
        ("united states", "US"),
        ("美国", "US"),
        ("美國", "US"),
        ("洛杉矶", "US"),
        ("洛杉磯", "US"),
        ("硅谷", "US"),
        ("矽谷", "US"),
        ("圣何塞", "US"),
        ("聖荷西", "US"),
        ("西雅图", "US"),
        ("西雅圖", "US"),
        ("纽约", "US"),
        ("紐約", "US"),
        ("турция", "TR"),
        ("turkey", "TR"),
        ("istanbul", "TR"),
        ("土耳其", "TR"),
        ("казахстан", "KZ"),
        ("kazakhstan", "KZ"),
        ("россия", "RU"),
        ("russia", "RU"),
        ("moscow", "RU"),
        ("俄罗斯", "RU"),
        ("俄羅斯", "RU"),
        ("莫斯科", "RU"),
        ("австрия", "AT"),
        ("austria", "AT"),
        ("vienna", "AT"),
        ("奥地利", "AT"),
        ("奧地利", "AT"),
        ("швейцария", "CH"),
        ("switzerland", "CH"),
        ("zurich", "CH"),
        ("瑞士", "CH"),
        ("сингапур", "SG"),
        ("singapore", "SG"),
        ("新加坡", "SG"),
        ("狮城", "SG"),
        ("獅城", "SG"),
        ("япония", "JP"),
        ("japan", "JP"),
        ("tokyo", "JP"),
        ("osaka", "JP"),
        ("日本", "JP"),
        ("东京", "JP"),
        ("東京", "JP"),
        ("大阪", "JP"),
        ("корея", "KR"),
        ("korea", "KR"),
        ("seoul", "KR"),
        ("韩国", "KR"),
        ("韓國", "KR"),
        ("首尔", "KR"),
        ("首爾", "KR"),
        ("гонконг", "HK"),
        ("hong kong", "HK"),
        ("香港", "HK"),
        ("taiwan", "TW"),
        ("taipei", "TW"),
        ("台湾", "TW"),
        ("台灣", "TW"),
        ("臺灣", "TW"),
        ("台北", "TW"),
        ("臺北", "TW"),
        ("macau", "MO"),
        ("macao", "MO"),
        ("澳门", "MO"),
        ("澳門", "MO"),
        ("china", "CN"),
        ("中国", "CN"),
        ("中國", "CN"),
        ("iran", "IR"),
        ("tehran", "IR"),
        ("иран", "IR"),
        ("伊朗", "IR"),
        ("канада", "CA"),
        ("canada", "CA"),
        ("加拿大", "CA"),
        ("италия", "IT"),
        ("italy", "IT"),
        ("意大利", "IT"),
        ("義大利", "IT"),
        ("испания", "ES"),
        ("spain", "ES"),
        ("西班牙", "ES"),
        ("чехия", "CZ"),
        ("czech", "CZ"),
        ("оаэ", "AE"),
        ("uae", "AE"),
        ("dubai", "AE"),
        ("阿联酋", "AE"),
        ("阿聯酋", "AE"),
        ("迪拜", "AE"),
        ("杜拜", "AE"),
        ("australia", "AU"),
        ("sydney", "AU"),
        ("澳大利亚", "AU"),
        ("澳大利亞", "AU"),
        ("澳洲", "AU"),
        ("india", "IN"),
        ("印度", "IN"),
        ("malaysia", "MY"),
        ("马来西亚", "MY"),
        ("馬來西亞", "MY"),
        ("thailand", "TH"),
        ("泰国", "TH"),
        ("泰國", "TH"),
        ("vietnam", "VN"),
        ("越南", "VN"),
        ("philippines", "PH"),
        ("菲律宾", "PH"),
        ("菲律賓", "PH"),
        ("indonesia", "ID"),
        ("印尼", "ID"),
        ("印度尼西亚", "ID"),
        ("ireland", "IE"),
        ("爱尔兰", "IE"),
        ("愛爾蘭", "IE"),
        ("brazil", "BR"),
        ("巴西", "BR"),
        ("argentina", "AR"),
        ("阿根廷", "AR"),
    ] {
        if lower.contains(kw) {
            return cc.to_string();
        }
    }

    // 3. Check standalone two-letter ISO codes.
    for token in label.split(|c: char| !c.is_ascii_alphabetic()) {
        let up = token.to_ascii_uppercase();
        if matches!(
            up.as_str(),
            "NL" | "DE"
                | "FI"
                | "US"
                | "GB"
                | "UK"
                | "FR"
                | "SE"
                | "PL"
                | "TR"
                | "SG"
                | "JP"
                | "KR"
                | "HK"
                | "TW"
                | "MO"
                | "CN"
                | "IR"
                | "MY"
                | "TH"
                | "VN"
                | "PH"
                | "ID"
                | "AR"
                | "KZ"
                | "RU"
                | "AT"
                | "CH"
                | "EE"
                | "LV"
                | "LT"
                | "IE"
                | "BE"
                | "NO"
                | "DK"
                | "IT"
                | "ES"
                | "CZ"
                | "AE"
                | "CA"
                | "BR"
                | "IN"
                | "AU"
                | "UA"
                | "MD"
                | "RO"
                | "BG"
                | "GR"
                | "PT"
                | "HU"
                | "SK"
                | "SI"
                | "HR"
                | "RS"
                | "IL"
        ) {
            return if up == "UK" { "GB".to_string() } else { up };
        }
    }
    String::new()
}

#[cfg(test)]
mod tests {
    use super::{detect_country_code, extract_flag_emoji_country_code};

    #[test]
    fn flag_extraction_returns_first_regional_indicator_pair() {
        assert_eq!(extract_flag_emoji_country_code("🇳🇱 Amsterdam"), "NL");
        assert_eq!(extract_flag_emoji_country_code("🇩🇪 🇳🇱"), "DE");
        assert_eq!(extract_flag_emoji_country_code("No flag"), "");
    }

    #[test]
    fn country_detection_preserves_russian_english_and_city_aliases() {
        assert_eq!(detect_country_code("Нидерланды"), "NL");
        assert_eq!(detect_country_code("Germany"), "DE");
        assert_eq!(detect_country_code("Frankfurt"), "DE");
        assert_eq!(detect_country_code("Helsinki"), "FI");
        assert_eq!(detect_country_code("Tokyo"), "JP");
    }

    #[test]
    fn country_detection_preserves_standalone_iso_tokens() {
        assert_eq!(detect_country_code("NL Edge"), "NL");
        assert_eq!(detect_country_code("UK London"), "GB");
        assert_eq!(detect_country_code("Canada CA"), "CA");
        assert_eq!(detect_country_code("Unknown region"), "");
    }

    #[test]
    fn flag_country_takes_precedence_over_other_label_tokens() {
        assert_eq!(detect_country_code("🇳🇱 Germany"), "NL");
    }

    #[test]
    fn country_detection_supports_chinese_and_iran_aliases() {
        assert_eq!(detect_country_code("香港 01"), "HK");
        assert_eq!(detect_country_code("台灣台北"), "TW");
        assert_eq!(detect_country_code("日本东京"), "JP");
        assert_eq!(detect_country_code("新加坡 IEPL"), "SG");
        assert_eq!(detect_country_code("美国洛杉矶"), "US");
        assert_eq!(detect_country_code("伊朗节点"), "IR");
        assert_eq!(detect_country_code("TW Edge"), "TW");
    }
}

use wasm_bindgen::prelude::*;

#[wasm_bindgen]
pub fn tracks_json(category: &str, query: &str) -> String {
    lxwstxr_core::tracks_json(category, query)
}

#[wasm_bindgen]
pub fn setlist_summary_json(ids_csv: &str) -> String {
    lxwstxr_core::setlist_summary_json(ids_csv)
}

#[wasm_bindgen]
pub fn speed_preset_json(base_bpm: u16, mode: &str) -> String {
    lxwstxr_core::speed_preset_json(base_bpm, mode)
}

#[wasm_bindgen]
pub fn artist_meta_json() -> String {
    lxwstxr_core::artist_meta_json()
}

#[wasm_bindgen]
pub fn youtube_url() -> String {
    lxwstxr_core::YOUTUBE_URL.to_string()
}

#[wasm_bindgen]
pub fn categories_json() -> String {
    lxwstxr_core::categories_json()
}

#[wasm_bindgen]
pub fn speed_presets_json() -> String {
    lxwstxr_core::speed_presets_json()
}

#[wasm_bindgen]
pub fn viewport_tier(width: u32) -> String {
    lxwstxr_core::viewport_tier(width).to_string()
}

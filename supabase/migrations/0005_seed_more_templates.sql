-- =============================================================================
-- Eternal Moments — Migration 0005: Seed 3 Additional Commercial Wedding Templates
-- =============================================================================

INSERT INTO public.invitation_templates (slug, name, subtitle, description, preview_image_url, accent_color, is_active, sort_order, config)
VALUES
  (
    'royal-javanese',
    'Royal Javanese',
    'Keraton Gold & Adat Jawa',
    'Kemegahan adat Jawa klasik bernuansa keraton dengan ornamen Gunungan emas, ukiran batik halus, dan atmosfer hangat berwibawa.',
    'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80',
    '#D4AF37',
    TRUE,
    4,
    '{"palette": ["#1B140E", "#2A1F16", "#D4AF37", "#F5ECD7"], "style": "keraton-heritage"}'::jsonb
  ),
  (
    'islamic-emerald',
    'Islamic Emerald',
    'Islami Modern & Sage Mihrab',
    'Desain Islami kontemporer yang teduh dengan lengkung Mihrab elegan, pola bintang geometris, sentuhan zamrud lembut dan emas.',
    'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80',
    '#1D473C',
    TRUE,
    5,
    '{"palette": ["#14332B", "#F4F8F6", "#C7A562", "#1D473C"], "style": "islamic-modern"}'::jsonb
  ),
  (
    'botanical-garden',
    'Botanical Sage',
    'Outdoor Rustic & Olive Linen',
    'Nuansa taman outdoor yang segar dan intim dengan tekstur linen hangat, ilustrasi daun zaitun, dan aksen terracotta organik.',
    'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=80',
    '#5A6E58',
    TRUE,
    6,
    '{"palette": ["#F6F4EE", "#5A6E58", "#C47D61", "#2E352D"], "style": "rustic-botanical"}'::jsonb
  )
ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name,
  subtitle = EXCLUDED.subtitle,
  description = EXCLUDED.description,
  preview_image_url = EXCLUDED.preview_image_url,
  accent_color = EXCLUDED.accent_color,
  sort_order = EXCLUDED.sort_order,
  config = EXCLUDED.config;

-- =============================================================================
-- Eternal Moments — Migration 0003: Seed Premium Wedding Templates
-- =============================================================================

INSERT INTO public.invitation_templates (slug, name, subtitle, description, preview_image_url, accent_color, is_active, sort_order, config)
VALUES
  (
    'eternal-classic',
    'Eternal Classic',
    'Ivory & Soft Gold',
    'Keanggunan klasik bergaya stationery Eropa dengan bingkai lengkung emas halus, segel lilin interaktif, dan tipografi serif editorial.',
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
    '#B99A63',
    TRUE,
    1,
    '{"palette": ["#F8F5EF", "#E8D9C5", "#B99A63", "#44382F"], "style": "classic-editorial"}'::jsonb
  ),
  (
    'romantic-blossom',
    'Romantic Blossom',
    'Dusty Rose & Botanical Floral',
    'Nuansa taman romantis dengan ornamen ilustrasi bunga lembut, sapuan warna dusty rose, dan komposisi editorial yang hangat.',
    'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80',
    '#C99A9A',
    TRUE,
    2,
    '{"palette": ["#FDF8F7", "#F7ECEC", "#C99A9A", "#44382F"], "style": "botanical-romantic"}'::jsonb
  ),
  (
    'modern-minimalist',
    'Modern Minimalist',
    'Clean White & High-Fashion Editorial',
    'Estetika majalah mode modern dengan ruang putih lega, garis arsitektural tipis, tipografi kontras tinggi, dan tata letak asimetris.',
    'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=80',
    '#2B221C',
    TRUE,
    3,
    '{"palette": ["#FFFFFF", "#FAFAF8", "#8A8178", "#1A1817"], "style": "vogue-minimalist"}'::jsonb
  )
ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name,
  subtitle = EXCLUDED.subtitle,
  description = EXCLUDED.description,
  preview_image_url = EXCLUDED.preview_image_url,
  accent_color = EXCLUDED.accent_color,
  sort_order = EXCLUDED.sort_order,
  config = EXCLUDED.config;

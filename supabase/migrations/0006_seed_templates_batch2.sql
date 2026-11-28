-- =============================================================================
-- Eternal Moments — Migration 0006: Seed 3 Additional Commercial Wedding Templates
-- Batch 2: Sundanese Adat, Beach Tropical, Dark Luxury (9 templates total)
-- =============================================================================

INSERT INTO public.invitation_templates (slug, name, subtitle, description, preview_image_url, accent_color, is_active, sort_order, config)
VALUES
  (
    'sundanese',
    'Sundanese Adat',
    'Siger Gold & Mega Mendung',
    'Kemegahan adat Sunda dengan mahkota Siger emas, motif Mega Mendung khas Cirebon, dan nuansa merah marun hangat yang berwibawa.',
    'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80',
    '#C9A227',
    TRUE,
    7,
    '{"palette": ["#2E0D0D", "#451515", "#C9A227", "#F7EFE3"], "style": "sundanese-heritage"}'::jsonb
  ),
  (
    'beach-tropical',
    'Beach Tropical',
    'Ocean Blue & Sandy Shores',
    'Suasana pantai yang segar dan lapang dengan daun palem, biru laut, dan aksen koral — cocok untuk pernikahan tepi pantai dan Bali.',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    '#1F5F6B',
    TRUE,
    8,
    '{"palette": ["#F7F1E5", "#FFFFFF", "#1F5F6B", "#23414A"], "style": "beach-tropical"}'::jsonb
  ),
  (
    'dark-luxury',
    'Dark Luxury',
    'Black Tie & Champagne Gold',
    'Elegansi black-tie dengan latar hitam pekat, garis emas tipis, dan tipografi serif mewah untuk perayaan malam yang berkelas.',
    'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80',
    '#C6A15B',
    TRUE,
    9,
    '{"palette": ["#0D0D0F", "#17171B", "#C6A15B", "#F2EDE3"], "style": "dark-luxury"}'::jsonb
  )
ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name,
  subtitle = EXCLUDED.subtitle,
  description = EXCLUDED.description,
  preview_image_url = EXCLUDED.preview_image_url,
  accent_color = EXCLUDED.accent_color,
  sort_order = EXCLUDED.sort_order,
  config = EXCLUDED.config;

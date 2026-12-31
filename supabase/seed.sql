-- ============================================================================
-- Seed Data for Vijay Tailors
-- ============================================================================

insert into public.shop_settings (id, shop_name, tagline, phone, whatsapp_number, email, address)
values (
  1,
  'Vijay Tailors',
  'Bespoke Tailoring, Custom Couture & Heritage Craftsmanship',
  '+91 85089 90099 / +91 97884 99601',
  '918508990099',
  'concierge@vijaytailors.in',
  '3/45, North Street, Keelapoovani, Srivaikundam, Thoothukudi, 628303'
) on conflict (id) do nothing;

insert into public.categories (name, name_ta, slug, description, sort_order) values
('Men''s Tailoring', 'ஆண்கள் தையல்', 'mens-tailoring', 'Bespoke shirts, trousers, 3-piece suits, kurtas, and royal sherwanis.', 1),
('Women''s Tailoring', 'பெண்கள் தையல்', 'womens-tailoring', 'Bridal silk blouses, designer kurtis, evening gowns, and salwars.', 2),
('Kids'' Tailoring', 'குழந்தைகள் தையல்', 'kids-tailoring', 'Festive ethnic wear, party outfits, and tailored school uniforms.', 3),
('Wedding Collections', 'திருமண ஆடைகள்', 'wedding-collections', 'Hand-embroidered bridal lehengas, groom sherwanis, and reception tuxedos.', 4),
('Alteration Services', 'மாற்றம் & சரிசெய்தல்', 'alterations', 'Precision resizing, tapering, and heirloom garment restoration.', 5),
('Bulk & Uniforms', 'மொத்த ஆர்டர்கள்', 'bulk-orders', 'Corporate suiting, hospitality attire, and school/college uniforms.', 6)
on conflict (slug) do nothing;

insert into public.fabrics (name, material_type, color_name, color_hex, price_per_meter, stock_meters) values
('Giza Egyptian Cotton', 'Cotton', 'Ivory Cream', '#F5EFE6', 650, 120),
('Raymond Super 120s Wool', 'Wool', 'Obsidian Black', '#141418', 2400, 65),
('Kanchipuram Pure Silk', 'Silk', 'Royal Gold', '#D4AF37', 3200, 40),
('Italian Midnight Velvet', 'Velvet', 'Midnight Black', '#0F0F14', 2800, 35),
('Belgian Heritage Linen', 'Linen', 'Warm Beige', '#D8C7AE', 1100, 85),
('Banarasi Zari Brocade', 'Brocade', 'Crimson Maroon', '#6B1D2F', 2600, 50)
on conflict do nothing;

insert into public.coupons (code, title, discount_type, discount_value, min_order, valid_until) values
('ROYAL15', 'Wedding Season 15% Off', 'percent', 15, 5000, '2027-03-31'),
('PONGAL500', 'Pongal Festive ₹500 Off', 'flat', 500, 2500, '2027-01-31'),
('FIRSTSTITCH', 'Welcome ₹250 Off First Order', 'flat', 250, 1000, '2027-12-31')
on conflict (code) do nothing;

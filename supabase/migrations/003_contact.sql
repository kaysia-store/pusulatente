-- Adres, telefon ve harita. Daha önce boş kurulan site_settings satırını doldurur.
-- Panelden değiştirilmiş alanlara dokunmaz.

update public.site_settings
set
  phone = '0537 477 89 33',
  whatsapp = '0537 477 89 33',
  address = 'Kızılarık, Köroğlu Blv. Çil Apt No.53/A',
  city = '07100 Muratpaşa/Antalya',
  maps_url = 'https://maps.google.com/?cid=2794640564828016704',
  updated_at = now()
where id = 1
  and phone = ''
  and whatsapp = ''
  and address = '';

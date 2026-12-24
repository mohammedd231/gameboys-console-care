-- Product photos (AI studio shots in /public/products) + real prices. Unpriced new items are hidden until priced in Admin.
insert into public.shop_products (id, name, category, price, image, tag, active, sort) values
 ('ps5-disc','PlayStation 5 Console (Disc + Digital)','PS5',52000,'/products/ps5-disc.webp','Hot',true,1),
 ('ps5-digital','PlayStation 5 Digital Edition (Digital Only)','PS5',47000,'/products/ps5-digital.webp','',true,2),
 ('ps5-pad','DualSense Wireless Controller – White','PS5',3800,'/products/ps5-pad.webp','',true,3),
 ('ps5-pad-red','DualSense Wireless Controller – Cosmic Red','PS5',0,'/products/ps5-pad-red.webp','',false,4),
 ('ps4-slim','PlayStation 4 Slim 1TB','PS4',14500,'/products/ps4-slim.webp','Used – checked',true,5),
 ('ps4-pad','DualShock 4 Controller – Black','PS4',2200,'/products/ps4-pad.webp','',true,6),
 ('ps4-pad-orange','DualShock 4 Controller – Orange','PS4',0,'/products/ps4-pad-orange.webp','',false,7),
 ('xbox-x','Xbox Series X','Xbox',31000,'/products/xbox-x.webp','',true,8),
 ('switch','Nintendo Switch Console','Handhelds',0,'/products/switch.webp','',false,9),
 ('ps-portal','PlayStation Portal Remote Player','Handhelds',0,'/products/ps-portal.webp','',false,10),
 ('psp','Sony PSP Portable Console','Handhelds',0,'/products/psp.webp','',false,11),
 ('r36s-black','R36S Retro Handheld Console – Black','Handhelds',0,'/products/r36s-black.webp','',false,12),
 ('r36s-blue','R36S Retro Handheld Console – Blue','Handhelds',0,'/products/r36s-blue.webp','',false,13),
 ('g29-wheel','Logitech G29 Driving Force Racing Wheel','Accessories',0,'/products/g29-wheel.webp','',false,14),
 ('g-shifter','Logitech Driving Force Shifter','Accessories',0,'/products/g-shifter.webp','',false,15),
 ('ctrl-kit','Controller Accessories Kit','Accessories',0,'/products/ctrl-kit.webp','',false,16),
 ('ps-backpack','PlayStation-Style Backpack','Accessories',0,'/products/ps-backpack.webp','',false,17),
 ('fc27-ps5','EA SPORTS FC 27 (PS5 Disc)','Games',3700,'/products/fc27-ps5.webp','New',true,18),
 ('cod-mw-ps5','Call of Duty: Modern Warfare (PS5 Disc)','Games',3750,'/products/cod-mw-ps5.webp','',true,19),
 ('rayman-ps5','Rayman Legends Retold (PS5 Disc)','Games',3200,'/products/rayman-ps5.webp','',true,20)
on conflict (id) do update set name=excluded.name, category=excluded.category, image=excluded.image, tag=excluded.tag, sort=excluded.sort,
  price = case when excluded.price > 0 then excluded.price else public.shop_products.price end,
  active = case when excluded.price > 0 then excluded.active else public.shop_products.active end;
select id, name, price, active from public.shop_products order by sort;

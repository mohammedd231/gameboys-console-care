-- 12 famous PS4 disc games (placeholder prices in EGP — edit in the admin Products tab).
delete from public.shop_products where id = 'games';
insert into public.shop_products (id, name, category, price, image, tag, sort) values
 ('god-of-war','God of War (PS4 Disc)','Games',800,'/games/god-of-war.jpg','',20),
 ('last-of-us-2','The Last of Us Part II (PS4 Disc)','Games',900,'/games/last-of-us-2.jpg','',21),
 ('spider-man','Marvel''s Spider-Man (PS4 Disc)','Games',800,'/games/spider-man.jpg','',22),
 ('rdr2','Red Dead Redemption 2 (PS4 Disc)','Games',1100,'/games/rdr2.jpg','',23),
 ('gta-v','Grand Theft Auto V (PS4 Disc)','Games',900,'/games/gta-v.jpg','Hot',24),
 ('fc-26','EA SPORTS FC 27 (PS4 Disc)','Games',1800,'/games/fc-26.jpg','New',25),
 ('uncharted-4','Uncharted 4: A Thief''s End (PS4 Disc)','Games',600,'/games/uncharted-4.jpg','',26),
 ('horizon-zd','Horizon Zero Dawn (PS4 Disc)','Games',600,'/games/horizon-zd.jpg','',27),
 ('ghost-of-tsushima','Ghost of Tsushima (PS4 Disc)','Games',1000,'/games/ghost-of-tsushima.jpg','',28),
 ('gran-turismo-7','Gran Turismo 7 (PS4 Disc)','Games',1200,'/games/gran-turismo-7.jpg','',29),
 ('mortal-kombat-11','Mortal Kombat 11 (PS4 Disc)','Games',700,'/games/mortal-kombat-11.jpg','',30),
 ('hogwarts-legacy','Hogwarts Legacy (PS4 Disc)','Games',1300,'/games/hogwarts-legacy.jpg','',31)
on conflict (id) do nothing;
select count(*) from public.shop_products;

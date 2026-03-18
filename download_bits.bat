@echo off
mkdir assets 2>nul

echo Downloading images...

bitsadmin /transfer "p1" https://images.unsplash.com/photo-1534073828943-f801091a7d58?auto=format^&fit=crop^&w=400^&q=80 "%cd%\assets\p1.jpg"
bitsadmin /transfer "p2" https://images.unsplash.com/photo-1594213114663-d94db9b17126?auto=format^&fit=crop^&w=400^&q=80 "%cd%\assets\p2.jpg"
bitsadmin /transfer "p3" https://images.unsplash.com/photo-1620641933457-99e39962cd65?auto=format^&fit=crop^&w=400^&q=80 "%cd%\assets\p3.jpg"
bitsadmin /transfer "p4" https://images.unsplash.com/photo-1513506003830-19f8bf82260f?auto=format^&fit=crop^&w=400^&q=80 "%cd%\assets\p4.jpg"
bitsadmin /transfer "p5" https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format^&fit=crop^&w=400^&q=80 "%cd%\assets\p5.jpg"
bitsadmin /transfer "p6" https://images.unsplash.com/photo-1524995943202-e2a8ab6b978d?auto=format^&fit=crop^&w=400^&q=80 "%cd%\assets\p6.jpg"
bitsadmin /transfer "p7" https://images.unsplash.com/photo-1616763435132-75051a31b40b?auto=format^&fit=crop^&w=400^&q=80 "%cd%\assets\p7.jpg"
bitsadmin /transfer "hero" https://images.unsplash.com/photo-1487014679447-9f8336841d58?auto=format^&fit=crop^&w=800^&q=80 "%cd%\assets\hero.jpg"

echo Done.

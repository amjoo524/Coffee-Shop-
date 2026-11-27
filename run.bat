@echo off
cd /d f:\projects\coffee-shop
rmdir /s /q .next 2>nul
npm install
echo INSTALL_DONE

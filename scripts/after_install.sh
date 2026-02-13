#!/bin/bash

# navigate to app folder
cd /app

# install dependencies
npm install
npm run build
cp -r dist/* /var/www/html
npm install pm2 -g
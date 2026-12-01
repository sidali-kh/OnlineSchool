
#!/bin/bash
set -e

cd /var/www/html

# Use Render's assigned port
PORT="${PORT:-10000}"

# Configure Apache port
sed -i "s/Listen 80/Listen ${PORT}/" /etc/apache2/ports.conf

sed -i "s/<VirtualHost \*:80>/<VirtualHost *:${PORT}>/" \
    /etc/apache2/sites-available/000-default.conf

# Create required Laravel directories
mkdir -p storage/app/public \
         storage/framework/cache \
         storage/framework/sessions \
         storage/framework/views \
         storage/logs \
         bootstrap/cache

# Ensure public storage symlink exists
if [ ! -L public/storage ] || [ ! -e public/storage ]; then
    rm -rf public/storage
    php artisan storage:link
fi

# Set Laravel permissions
chown -R www-data:www-data storage bootstrap/cache
chmod -R 775 storage bootstrap/cache

# Start Apache
exec apache2-foreground

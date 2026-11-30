#!/usr/bin/env bash
# Exit on error
set -o errexit

pip install --upgrade pip
pip install -r requirements/base.txt

python manage.py collectstatic --no-input
python manage.py migrate --no-input

# Xóa toàn bộ dữ liệu demo cũ và đồng bộ duy nhất dữ liệu thực tế hiện tại từ máy local
python manage.py restore_prod_data --clean --force

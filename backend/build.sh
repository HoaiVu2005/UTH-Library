#!/usr/bin/env bash
# Exit on error
set -o errexit

pip install --upgrade pip
pip install -r requirements/base.txt

python manage.py collectstatic --no-input
python manage.py migrate --no-input

# Đồng bộ toàn bộ dữ liệu thực tế hiện tại (Sách, Bạn đọc Lê Hoài Vũ, Mượn trả, Phạt)
python manage.py restore_prod_data

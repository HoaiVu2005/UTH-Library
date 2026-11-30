#!/usr/bin/env bash
# Exit on error
set -o errexit

pip install --upgrade pip
pip install -r requirements/base.txt

python manage.py collectstatic --no-input
python manage.py migrate --no-input

# Nạp dữ liệu mẫu AI nếu database còn trống
python manage.py restore_ai_database --if-empty || true

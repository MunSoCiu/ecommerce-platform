#!/bin/sh
# chờ MySQL
until nc -z mysql 3306; do
  echo "Waiting for MySQL..."
  sleep 2
done
# chờ Redis
until nc -z redis 6379; do
  echo "Waiting for Redis..."
  sleep 1
done

exec "$@"

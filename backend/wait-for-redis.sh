#!/bin/sh
# chờ Redis sẵn sàng
until nc -z redis 6379; do
  echo "Waiting for Redis..."
  sleep 1
done
exec "$@"

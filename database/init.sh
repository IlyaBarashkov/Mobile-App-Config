echo "Create db: config"
docker exec -it db psql -U nestuser -h localhost -p 5432 -e "create database if not exists config"
-- Создание таблицы для научных данных
CREATE TABLE IF NOT EXISTS measurements (
    id SERIAL PRIMARY KEY,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    value DOUBLE PRECISION NOT NULL,
    sensor_id VARCHAR(50),
    category VARCHAR(50)
);

-- Создание таблицы пользователей для демонстрации
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Вставка тестовых данных
INSERT INTO measurements (timestamp, value, sensor_id, category) 
VALUES 
    (NOW() - INTERVAL '1 day', 25.5, 'sensor_1', 'temperature'),
    (NOW() - INTERVAL '2 days', 30.2, 'sensor_2', 'temperature'),
    (NOW() - INTERVAL '3 days', 15.7, 'sensor_1', 'temperature')
ON CONFLICT DO NOTHING;
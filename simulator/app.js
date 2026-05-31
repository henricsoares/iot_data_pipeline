const aedes = require('aedes')();
const net = require('net');
const mqtt = require('mqtt');

const TOPIC = process.env.MQTT_TOPIC || 'bancoiot/sensor';
const SENSOR_COUNT = parseInt(process.env.SENSOR_COUNT || '5');
const PUBLISH_INTERVAL = parseInt(process.env.PUBLISH_INTERVAL || '2000');

// Start MQTT broker on port 1883
const server = net.createServer(aedes.handle);
const PORT = 1883;

server.listen(PORT, () => {
    console.log(`Broker MQTT rodando em 0.0.0.0:${PORT}`);
});

// Wait for broker to be ready, then start publisher
setTimeout(() => {
    startPublisher();
}, 1000);

function genPayload(sensorId) {
    return {
        sensor_id: `sensor_${sensorId}`,
        temperature: parseFloat((Math.random() * 20 + 15).toFixed(2)),
        humidity: parseFloat((Math.random() * 70 + 20).toFixed(2)),
        soil_moisture: parseFloat((Math.random() * 600 + 200).toFixed(2)),
        timestamp: new Date().toISOString()
    };
}

function startPublisher() {
    const client = mqtt.connect('mqtt://localhost:1883');

    client.on('connect', () => {
        console.log('Publicador conectado ao broker');

        setInterval(() => {
            for (let i = 1; i <= SENSOR_COUNT; i++) {
                const payload = genPayload(i);
                const msg = JSON.stringify(payload);
                client.publish(TOPIC, msg);
                console.log(`Publicado: ${msg}`);
            }
        }, PUBLISH_INTERVAL);
    });

    client.on('error', (err) => {
        console.error('Erro no publicador:', err);
    });
}

aedes.on('clientError', (client, err) => {
    console.error('Erro do cliente:', err);
});

process.on('SIGINT', () => {
    console.log('Encerrando broker...');
    aedes.close();
    server.close();
    process.exit(0);
});

# Projeto Final - Infraestrutura Docker

Conteúdo: compose com serviços para Node-RED, MongoDB, e um broker MQTT+simulador em Node.js.

Como executar:

1. Suba os containers:

```bash
docker compose up -d --build
```

3. Verifique os serviços:

- Node-RED: http://localhost:1880
- MQTT broker: localhost:1883 (broker aedes rodando dentro do container `sensor-simulator`)
- MongoDB: localhost:27017

Logs do simulador (broker + publicador de sensores):

```bash
docker logs -f sensor-simulator
```

Configuração Node-RED:
- Configure um nó **MQTT In** para conectar a `simulator:1883` (hostname dentro da rede Docker)
- Tópico: `bancoiot/sensor` (padrão)
- O simulador publica 5 sensores a cada 2 segundos

Importação do fluxo Node-RED:
- Importe o arquivo `henrique_soares.json` no Node-RED via Menu > Import > Clipboard / File
- Depois de importar, clique em **Deploy** para ativar o fluxo

MongoDB no Docker:
- Host: `mongo`
- Porta: `27017`
- Database: `iot_plataforma`
- Collection: `telemetria_bruta`

Como iniciar:
1. `docker compose up -d --build`
2. Acesse Node-RED em `http://localhost:1880`

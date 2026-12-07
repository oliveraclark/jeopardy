import * as signalR from '@microsoft/signalr';
const connection = new signalR.HubConnectionBuilder()
    .withUrl('/gameHub')
    .withAutomaticReconnect()
    .build();
connection.start().catch(err => console.error(err));
export default connection;
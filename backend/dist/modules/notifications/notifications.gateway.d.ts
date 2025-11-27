import { OnGatewayInit } from "@nestjs/websockets";
import { Server, Socket } from "socket.io";
export declare class NotificationsGateway implements OnGatewayInit {
    server: Server;
    private logger;
    afterInit(): void;
    handleJoin(userId: number, client: Socket): void;
    sendToUser(userId: number, notification: any): void;
    broadcast(notification: any): void;
}

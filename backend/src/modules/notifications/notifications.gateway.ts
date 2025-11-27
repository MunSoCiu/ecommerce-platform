import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayInit,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
} from "@nestjs/websockets";
import { Server, Socket } from "socket.io";
import { Logger } from "@nestjs/common";

@WebSocketGateway({
  cors: { origin: "*" },
  namespace: "/ws/notifications",
})
export class NotificationsGateway implements OnGatewayInit {
  @WebSocketServer()
  server!: Server;

  private logger = new Logger(NotificationsGateway.name);

  afterInit() {
    this.logger.log("✅ Notification Gateway Initialized");
  }

  @SubscribeMessage("join")
  handleJoin(@MessageBody() userId: number, @ConnectedSocket() client: Socket) {
    client.join(`user_${userId}`);
    this.logger.log(`User ${userId} joined notifications channel`);
  }

  sendToUser(userId: number, notification: any) {
    this.server.to(`user_${userId}`).emit("notification", notification);
  }

  broadcast(notification: any) {
    this.server.emit("notification", notification);
  }
}

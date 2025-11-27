import { PaymentsService } from "./payments.service";
import { PaymentDto } from "./dto/payment.dto";
export declare class PaymentsController {
    private readonly paymentsService;
    constructor(paymentsService: PaymentsService);
    createPayment(dto: PaymentDto): Promise<{
        payUrl: any;
        orderId: string;
    }>;
    momoCallback(query: any): Promise<{
        message: string;
        orderId: number;
        resultCode?: undefined;
    } | {
        message: string;
        resultCode: any;
        orderId?: undefined;
    }>;
}

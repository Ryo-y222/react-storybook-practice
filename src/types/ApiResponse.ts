export interface ResponseType<T = undefined>{
    code: number,
    data?: T;
    message?: string;
}

export type IErrorResponse = {
    code: string;
    config: any; //type.eslint@typescript-eslint/no-explicit-any
    message: string;
    request: any;
    response: {
        config: any;
        data: {
            error: string;
            message: string;
        };
        headers: any;
        request: any;
        status: number;
        statusText: string;
    }
}
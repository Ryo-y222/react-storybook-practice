import { useCallback } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { useAuthContext } from "../../../hooks/useAuthContext";

import { login } from "../../../apis/auth";

const schema = z.object({
    email: z
    .string()
    .nonempty("メールアドレスは必須です")
    .email("メールアドレスの形式で入力して下さい"),
    password: z
    .string()
    .nonempty("パスワードは必須です")
    .min(8, "8文字以上で入力して下さい"),
    password_confirmation: z
    .string()
    .min(8, "8文字以上で入力して下さい"),
});

export const useLoginTemplate = () => {
    const { signIn } = useAuthContext();

    const {
        control,
        handleSubmit,
        formState: { errors },
        setError,
    } = useForm<z.infer<typeof schema>>({
        resolver: zodResolver(schema),
        defaultValues: {
            email: "",
            password: "",
            password_confirmation: "",
        },
    });

    const handleLoginSubmit = handleSubmit(
        useCallback(
            async (values: z.infer<typeof schema>) => {
                if(values.password !== values.password_confirmation){
                    setError("password", {
                        type: "manual",
                        message: "確認パスワードと一致しません",
                    });
                    return;
                }
                const {email, password} = values;
                const res = await login(email, password);
                if(res.code !== 200 || !res.data) {
                    setError("email", {
                        type: "manual",
                        message: res.message,
                    });
                    return;
                }
                signIn(res.data?.user, res.data?.token);
            },
            [signIn, setError]
        )
    );
    return {
        control,
        errors,
        handleLoginSubmit,
    };
};
import { revalidatePath } from 'next/cache'
import type { AxiosError, AxiosResponse } from 'axios'
import { CommonResponse } from '../api/type';

export async function actionHandler<
	TFn extends (
		...args: Parameters<TFn>
	) => Promise<AxiosResponse<CommonResponse<TData>>>,
	TData = Awaited<ReturnType<TFn>> extends AxiosResponse<
		CommonResponse<infer D>
	>
		? D
		: never,
>(
	fn: TFn,
	args: Parameters<TFn>,
	options?: { revalidate?: string; revalidateType?: 'page' | 'layout' },
): Promise<CommonResponse<TData>> {
	try {
		const response = await fn(...args)
		const body = response.data

		if (options?.revalidate) {
			revalidatePath(options.revalidate, options.revalidateType ?? 'page')
		}

		return {
			...body,
			ok: true,
		} as CommonResponse<TData>
	} catch (err) {
		const error = err as AxiosError<
			CommonResponse<TData>
		>
		const data = error.response?.data
		return {
			success: false,
			data: null,
			httpStatusCode: data?.httpStatusCode ?? 500,
			message: data?.message ?? 'Unexpected error',
			systemDateTime: data?.systemDateTime ?? new Date().toISOString(),
			apiName: data?.apiName ?? ''
		}
	}
}

export function actionHandlerFor<TArgs extends unknown[], TData>(
	apiFn: (...args: TArgs) => Promise<AxiosResponse<CommonResponse<TData>>>,
	options?: { revalidate?: string; revalidateType?: 'page' | 'layout' },
) {
	return (...args: TArgs) => actionHandler(apiFn, args, options)
}

;[
	{
		field: '',
		message: '',
	},
]

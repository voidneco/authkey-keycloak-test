'use client'

import { useSnackbar } from 'notistack';

export function Snackbar() {
    const { enqueueSnackbar } = useSnackbar();

    return {
        success: (msg: string) => {
            enqueueSnackbar(msg, {variant: 'success'});
        },

        failure: (msg: string) => {
            enqueueSnackbar(msg, {variant: 'error'});
        }
    }
}
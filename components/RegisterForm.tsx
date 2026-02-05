'use client'

import { Visibility, VisibilityOff } from "@mui/icons-material";
import { Button, TextField, Stack, Divider, CircularProgress, IconButton, InputAdornment, OutlinedInput, InputLabel, FormControl } from "@mui/material";
import { useRegisterForm } from "./RegisterFormProvider";
import { useEffect, useState } from "react";
import { Snackbar } from "./StatusSnackbar"

export default function RegisterForm() {
    const { formik, submitStatus, resetStatus } = useRegisterForm();
    const [showPassword, setShowPassword] = useState(false);
    // const [isSubmitting, setIsSubmitting] = useState(false);
    const handleClickShowPassword = () => setShowPassword((show) => !show);
    const snackbar = Snackbar();

    const handleMouseDownPassword = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
    };

    const handleMouseUpPassword = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
    };

    useEffect(() => {
        if (submitStatus == 'success') {
            snackbar.success("Udalo sie")
        } else if (submitStatus == 'error') {
            snackbar.failure("Nie udalo sie")
        }
    }, [submitStatus])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // setIsSubmitting(true);

        try {
            await formik.submitForm();
        } catch (error) {
            console.error("Error submitting form:", error);
        } finally {
            setTimeout(() => {
                // setIsSubmitting(false);
            }, 1000)
        }
    };

    return (
        <>
            <form onSubmit={handleSubmit}>
                <Stack spacing={2} sx={{ maxWidth: 400, margin: 'auto', display: 'flex', minHeight: '100vh', justifyContent: 'center'}}>
                    <TextField
                        id="email"
                        name="email"
                        label="Email"
                        value={formik.values.email}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.email && Boolean(formik.errors.email)}
                        helperText={formik.touched.email && formik.errors.email}
                        // disabled={isSubmitting}
                        disabled={formik.isSubmitting}
                    />
                    <TextField
                        id="username"
                        name="username"
                        label="Nazwa użytkownika"
                        value={formik.values.username}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.username && Boolean(formik.errors.username)}
                        helperText={formik.touched.username && formik.errors.username}
                        // disabled={isSubmitting}
                        disabled={formik.isSubmitting}
                    />
                    <FormControl>
                        <InputLabel htmlFor="password">Hasło</InputLabel>
                        <OutlinedInput
                            id="password"
                            name="password"
                            label="Hasło"
                            type={showPassword ? 'text' : 'password'}
                            value={formik.values.password}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={formik.touched.password && Boolean(formik.errors.password)}
                            // disabled={isSubmitting}
                            disabled={formik.isSubmitting}
                            endAdornment={
                                <InputAdornment position="end">
                                    <IconButton
                                        aria-label={
                                            showPassword ? 'hide the password' : 'display the password'
                                        }
                                        onClick={handleClickShowPassword}
                                        onMouseDown={handleMouseDownPassword}
                                        onMouseUp={handleMouseUpPassword}
                                        edge="end"
                                    >
                                        {showPassword ? <VisibilityOff /> : <Visibility />}
                                    </IconButton>
                                </InputAdornment>
                            }
                        />
                    </FormControl>
                    <TextField
                        id="confirmPassword"
                        name="confirmPassword"
                        label="Potwierdź Hasło"
                        type="password"
                        value={formik.values.confirmPassword}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.confirmPassword && Boolean(formik.errors.confirmPassword)}
                        helperText={formik.touched.confirmPassword && formik.errors.confirmPassword}
                        // disabled={isSubmitting}
                        disabled={formik.isSubmitting}
                    />

                    <Divider />
                    <Button
                        type="submit"
                        variant="contained"
                        // disabled={isSubmitting || !formik.isValid || !formik.dirty}
                        // startIcon={isSubmitting ? <CircularProgress size={20} color="inherit" /> : null}
                        disabled={formik.isSubmitting || !formik.isValid || !formik.dirty}
                        startIcon={formik.isSubmitting ? <CircularProgress size={20} color="inherit" /> : null}
                    >
                        Zarejestruj
                    </Button>
                </Stack>
            </form>

            {/*<SuccessToast open={submitStatus == 'success'} onClose={resetStatus} />*/}
            {/*<FailureToast open={submitStatus == 'error'} onClose={resetStatus} />*/}
        </>
    );
}
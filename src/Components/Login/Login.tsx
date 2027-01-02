import React from 'react';
import { useState, useEffect } from 'react'
import { Box, Grid, Typography } from '@mui/material';
import '../../assets/css/login.css'
import RestService from '../../API/API-helper';
import config from '../../config.json';
import { useNavigate } from 'react-router-dom';
import ApiClient from '../../API/API-client';
import { useForm } from "react-hook-form";
import apiClient from '../../API/API-client';


const Login: React.FC = () => {
    const navigate = useNavigate();
    const { register, handleSubmit, control, formState: { errors } } = useForm();
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    useEffect(() => {
        // Check if token exists
        const token = sessionStorage.getItem('token');
        if (token) {
            // Redirect to home
            navigate('/home');
        }
    }, []);
    const onSubmit = (data: any) => {
        userAuthenticate(data)
    }
    const userAuthenticate = async (data: any) => {
        const dataRequest = {
            "username": data.username,
            "password": data.password
        }
        try {
            const apiData = await ApiClient.post('login/authenticate', dataRequest, {});
            if (apiData) {
                if (apiData.data.data === 'Invalid credentials') {
                    setMessage("管理者ログイン: ログイン情報が正しくありません");
                } else {
                    sessionStorage.setItem('memberId', apiData.data.data.user.memberId);
                    ApiClient.setToken(apiData.data.data.token);
                    navigate('/home');
                }
            }
        } catch (error: any) {
            if (error.response && error.response.status === 403) {
                // navigate('/home');
                // Handle 403 error
                console.log("403 error occurred");
            } else {
                // Handle other errors
                console.log("Error occurred:", error);
            }
        }


    }

    return (
        <Box
            sx={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#f5f6f8',
                padding: 2,
            }}
        >
            <Box
                sx={{
                    width: '100%',
                    maxWidth: 380,
                    backgroundColor: '#ffffff',
                    borderRadius: '8px',
                    border: '1px solid #e0e0e0',
                    boxShadow: '0 2px 12px rgba(0, 0, 0, 0.06)',
                    padding: '32px 28px',
                }}
            >
                <form onSubmit={handleSubmit(onSubmit)}>
                    <Typography
                        variant="h6"
                        sx={{
                            fontWeight: 600,
                            textAlign: 'center',
                            marginBottom: '20px',
                            color: '#222',
                        }}
                    >
                        管理者ログイン
                    </Typography>

                    {message ? (
                        <Box
                            sx={{
                                backgroundColor: '#fdecea',
                                color: '#b71c1c',
                                border: '1px solid #f5c6cb',
                                borderRadius: '4px',
                                padding: '8px 12px',
                                fontSize: '13px',
                                marginBottom: '16px',
                                textAlign: 'center',
                            }}
                        >
                            {message}
                        </Box>
                    ) : null}

                    <Box sx={{ marginBottom: '16px' }}>
                        <Typography
                            component="label"
                            sx={{
                                display: 'block',
                                fontSize: '13px',
                                fontWeight: 500,
                                color: '#444',
                                marginBottom: '6px',
                            }}
                        >
                            ユーザーID
                        </Typography>
                        <input
                            type="text"
                            {...register("username")}
                            style={{
                                width: '100%',
                                padding: '10px 12px',
                                fontSize: '14px',
                                border: '1px solid #ccc',
                                borderRadius: '4px',
                                boxSizing: 'border-box',
                            }}
                        />
                    </Box>

                    <Box sx={{ marginBottom: '22px' }}>
                        <Typography
                            component="label"
                            sx={{
                                display: 'block',
                                fontSize: '13px',
                                fontWeight: 500,
                                color: '#444',
                                marginBottom: '6px',
                            }}
                        >
                            パスワード
                        </Typography>
                        <input
                            type="password"
                            {...register("password")}
                            style={{
                                width: '100%',
                                padding: '10px 12px',
                                fontSize: '14px',
                                border: '1px solid #ccc',
                                borderRadius: '4px',
                                boxSizing: 'border-box',
                            }}
                        />
                    </Box>

                    <button
                        type="submit"
                        name="Sub2"
                        style={{
                            width: '100%',
                            padding: '10px 16px',
                            fontSize: '14px',
                            fontWeight: 600,
                            color: '#ffffff',
                            backgroundColor: '#1976d2',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                        }}
                    >
                        ログイン
                    </button>
                </form>
            </Box>
        </Box>
    )
}

export default Login;
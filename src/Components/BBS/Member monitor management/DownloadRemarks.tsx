import { Button, Grid } from "@mui/material";
import React, { useEffect, useRef, useState } from "react";
import LeftPanBBS from "../../Common/LeftPanBBS";
import { useForm, Controller } from 'react-hook-form';
import '../../../assets/css/health.css';
import calenderimage from '../../../assets/images/icon_calender.gif'
import btncsvdownload from '../../../assets/images/btn.gif'
import refresh from '../../../assets/images/pg_15_btn_right.gif'
import ReactDatePicker from "react-datepicker";
import SearchMoDelDate from "./Member monitor Comp/SearchMoDelDate";
import DwnloadRemarkDate from "./Member monitor Comp/DwnloadRemarkDate";
import ApiClient from "../../../API/API-client";

const DownloadRemark = () => {
    let apiData: any;
    const { register, handleSubmit, watch, control, setValue, getValues, reset } = useForm();
    const batchDownload = watch('batchDownload');
    const downloadByType = watch('downloadByType');
    const checkboxes1To5 = watch(['normal', 'anxiety', 'blackmail', 'other', 'growingup']);
    const [resetDateFields, setResetDateFields] = useState(false);
    const [isButtonDisabled, setButtonDisabled] = useState(false);

    //handling the batch download checkbox
    const handleCheckboxAChange = (value: any) => {
        setValue('batchDownload', value);
        if (value) {
            setValue('downloadByType', false);
            setValue('normal', false);
            setValue('anxiety', false);
            setValue('blackmail', false);
            setValue('other', false);
            setValue('growingup', false);
            setValue('addition1', false);
            setValue('addition2', false);
        }
    };

    //handling download by type checkbox
    const handleCheckboxBChange = (value: any) => {
        setValue('downloadByType', value);
        if (value) {
            setValue('batchDownload', false);
            setValue('normal', true);
        }
        if (!value) {
            setValue('normal', false);
            setValue('anxiety', false);
            setValue('blackmail', false);
            setValue('other', false);
            setValue('growingup', false);
            setValue('addition1', false);
            setValue('addition2', false);

        }
    };
    const handleDownloadByType = (value: boolean, onChange: (value: boolean) => void) => {
        if (getValues('downloadByType')) {
            onChange(value);
        }
    };
    // The bottom button downloads directly (search results list removed per Admin Check 3)
    const onSubmit = () => {
        remarkCsvDownload();
    };


    const remarkCsvDownload = () => {
        const formData = getValues();
        const hasFilter = formData.speechnumber || formData.id || formData.keyword || formData.fromDate || formData.toDate;
        if (!batchDownload && !downloadByType && !hasFilter) {
            alert("いずれかの項目を入力するか、ダウンロード方法を選択して下さい。");
            return
        }
        DownloadCsvRemark(formData)
    };
    const handleReset = () => {
        setResetDateFields(true);
    };
    useEffect(() => {
        if (resetDateFields) {
            reset(); // Reset the form
            setResetDateFields(false); // Reset the state variable
        }
    }, [resetDateFields, reset]);


    //download the csv format of remarks 
    const DownloadCsvRemark = async (data: any) => {
        const formattedFromDate = data.fromDate ? `${data.fromDate}T00:00:00` : "";
        const formattedToDate = data.toDate ? `${data.toDate}T23:59:59` : "";
        const dataRequest = {
            ...(data.speechnumber && { remarkid: (data.speechnumber) }),
            ...(data.id && { memberid: data.id }),
            ...(data.keyword && { title: data.keyword }),
            ...(data.fromDate && { "fromDate": formattedFromDate }),
            ...(data.toDate && { "toDate": formattedToDate }),
            // "remarkid":data.speechnumber,
            // "memberid":data.id,
            // "title":data.keyword,
            // "fromDate":formattedFromDate,
            // "toDate":formattedToDate,           
            "normal": data.normal,
            "anxiety": data.anxiety,
            "blackmail": data.blackmail,
            "other": data.other,
            "growingup": data.growingup,
            "diary": !!data.addition1,
            "addition2": data.addition2,
        }
        try {
            apiData = await ApiClient.post('api/export/remarksDownload', dataRequest, {});
            if (apiData) {
                downloadFile(apiData.data, `remarkDownload`, 'text/csv')
            }
        } catch (error: any) {
            if (error.response && error.response.status === 403) {
                console.log("403 error occurred");
            } else {
                console.log("Error occurred:", error);
            }
        }

    }

    //converting the api response to csv format 
    const downloadFile = (data: any, fileName: any, fileType: any) => {
        const blob = new Blob(["\ufeff" + data], { type: "text/csv;charset=UTF-8" })
        const a = document.createElement('a')
        a.download = fileName
        a.href = window.URL.createObjectURL(blob)
        const clickEvt = new MouseEvent('click', {
            view: window,
            bubbles: true,
            cancelable: true,
        })
        a.dispatchEvent(clickEvt)
        a.remove()
    }
    return (
        <Grid container xs={12} padding={1} spacing={1}>
            <Grid item xs={3} spacing={2}>
                <LeftPanBBS />
            </Grid>
            <Grid item xs={9}>
                <Grid container>
                    <Grid className='p2red_bg_left'></Grid>
                    <Grid className='p2red_bg_midle'>
                        <Grid justifyContent={'space-between'} display={"flex"}>
                            <span className='verdana_big'>


                                C.発言内容のダウンロード</span>
                            <span className='verdana_big'> 会員モニター管理</span>
                        </Grid>
                    </Grid>
                    <Grid className='p2red_bg_right'></Grid>
                </Grid>
                <Grid item xs={12}>
                    <Grid className="hr"></Grid>
                    <span className="black"  >★いずれかの項目を入力して、発言内容を検索してダウンロード下さい。
                    </span>
                    <Grid className="hr"></Grid>
                </Grid>
                <Grid item xs={12} className="history_page">
                    <form name="downloadremark" onSubmit={handleSubmit(onSubmit)}>
                        <Grid item xs={12} className="table_seven" padding={3}>
                            {/*<Grid item xs={12} container className="black" padding={0.5}>*/}

                            {/*    <Grid item xs={2}><span className="black">●発言No</span></Grid>*/}
                            {/*    <Grid item xs={4}><input type="text" className="bdr_text"{...register("speechnumber")} /></Grid>*/}
                            {/*    <Grid item xs={4}><span className="black">●発言期間</span></Grid>*/}
                            {/*</Grid>*/}
                            {/*<Grid item xs={12} container padding={0.5}>*/}
                            {/*    <Grid item xs={2}><span className="black">●ID</span></Grid>*/}
                            {/*    <Grid item xs={4}><input type="text" className="bdr_text"{...register("id")} /></Grid>*/}
                            {/*    <Grid item xs={6} container>*/}

                            {/*        <DwnloadRemarkDate*/}
                            {/*            name="fromDate"*/}
                            {/*            control={control}*/}
                            {/*            setValue={setValue}*/}
                            {/*            reset={resetDateFields}*/}
                            {/*        />*/}
                            {/*        <span className="black">~</span>*/}
                            {/*        <DwnloadRemarkDate*/}
                            {/*            name="toDate"*/}
                            {/*            control={control}*/}
                            {/*            setValue={setValue}*/}
                            {/*            reset={resetDateFields}*/}
                            {/*        />*/}
                            {/*    </Grid>*/}
                            {/*</Grid>*/}
                            {/*<Grid item xs={12} container padding={0.5}>*/}
                            {/*    <Grid item xs={2}><span className="black">●キーワード</span></Grid>*/}
                            {/*    <Grid item xs={4}><input type="text" className="bdr_text" {...register("keyword")} /></Grid>*/}

                            {/*</Grid>*/}
                            <Grid item xs={12} container padding={0.5}>
                                <Controller
                                    name="batchDownload"
                                    control={control}
                                    render={({ field }) => (
                                        <input
                                            type="checkbox"
                                            checked={field.value}
                                            onChange={(e) => handleCheckboxAChange(e.target.checked)}
                                        />
                                    )}
                                />
                                <span className="black"> 一括ダウンロード</span>
                            </Grid>
                            <Grid item xs={12} container padding={0.5} display={"flex"} flexDirection={"row"}>

                                <Grid item xs={2}>
                                    <Controller
                                        name="downloadByType"
                                        control={control}
                                        render={({ field }) => (
                                            <input
                                                type="checkbox"
                                                checked={field.value}
                                                onChange={(e) => handleCheckboxBChange(e.target.checked)}
                                            />
                                        )}
                                    />
                                    <span className="black"> タイプ別ダウンロード</span>
                                </Grid>
                                <Grid paddingRight={2}><span className="black">(</span></Grid>

                                <Grid paddingRight={2}>
                                    <Controller
                                        name="normal"
                                        control={control}
                                        render={({ field }) => <input
                                            name={field.name}
                                            ref={field.ref}
                                            type="checkbox"
                                            checked={Boolean(field.value)}
                                            onBlur={field.onBlur}
                                            onChange={(e) => handleDownloadByType(e.currentTarget.checked, field.onChange)} />}
                                    />
                                    <span className="black">普通</span>
                                </Grid>

                                <Grid paddingRight={2}>
                                    <Controller
                                        name="anxiety"
                                        control={control}
                                        render={({ field }) => <input
                                            name={field.name}
                                            ref={field.ref}
                                            type="checkbox"
                                            checked={Boolean(field.value) && !batchDownload}
                                            onBlur={field.onBlur}
                                            onChange={(e) => handleDownloadByType(e.currentTarget.checked, field.onChange)} />}
                                    />
                                    <span className="black">不安 </span>
                                </Grid>
                                <Grid paddingRight={2}>
                                    <Controller
                                        name="blackmail"
                                        control={control}
                                        render={({ field }) => <input
                                            name={field.name}
                                            ref={field.ref}
                                            type="checkbox"
                                            checked={Boolean(field.value) && !batchDownload}
                                            onBlur={field.onBlur}
                                            onChange={(e) => handleDownloadByType(e.currentTarget.checked, field.onChange)} />}
                                    />
                                    <span className="black">強迫  </span>
                                </Grid>
                                <Grid paddingRight={2}>
                                    <Controller
                                        name="other"
                                        control={control}
                                        render={({ field }) => <input
                                            name={field.name}
                                            ref={field.ref}
                                            type="checkbox"
                                            checked={Boolean(field.value) && !batchDownload}
                                            onBlur={field.onBlur}
                                            onChange={(e) => handleDownloadByType(e.currentTarget.checked, field.onChange)} />}
                                    />
                                    <span className="black">その他 </span>
                                </Grid>
                                <Grid paddingRight={2}>
                                    <Controller
                                        name="growingup"
                                        control={control}
                                        render={({ field }) => <input
                                            name={field.name}
                                            ref={field.ref}
                                            type="checkbox"
                                            checked={Boolean(field.value) && !batchDownload}
                                            onBlur={field.onBlur}
                                            onChange={(e) => handleDownloadByType(e.currentTarget.checked, field.onChange)} />}
                                    />
                                    <span className="black">成長 </span>
                                </Grid>
                                <Grid paddingRight={2}>
                                    <Controller
                                        name="addition1"
                                        control={control}
                                        render={({ field }) => <input
                                            name={field.name}
                                            ref={field.ref}
                                            type="checkbox"
                                            checked={Boolean(field.value) && !batchDownload}
                                            onBlur={field.onBlur}
                                            onChange={(e) => handleDownloadByType(e.currentTarget.checked, field.onChange)} />}
                                    />
                                    <span className="black">日記 </span>
                                </Grid>
                                <Grid paddingRight={2}>
                                    <Controller
                                        name="addition2"
                                        control={control}
                                        render={({ field }) => <input
                                            name={field.name}
                                            ref={field.ref}
                                            type="checkbox"
                                            checked={Boolean(field.value) && !batchDownload}
                                            onBlur={field.onBlur}
                                            onChange={(e) => handleDownloadByType(e.currentTarget.checked, field.onChange)} />}
                                    />
                                    <span className="black">新規2</span>
                                </Grid>

                                <span className="black">)</span>

                            </Grid>

                        </Grid>
                        <Grid item xs={12}>
                            <Grid container display={"flex"} justifyContent={"center"}>
                                <Button type="submit" disabled={isButtonDisabled}>
                                    <img src={btncsvdownload} alt="ダウンロード" />
                                </Button>
                                <Button type="button" onClick={() => handleReset()}>
                                    <img src={refresh} />
                                </Button>
                            </Grid>
                        </Grid>
                    </form>
                </Grid>
            </Grid>

        </Grid>
    );
};

export default DownloadRemark;




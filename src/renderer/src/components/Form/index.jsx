import { Submit } from "./submit";
import { ClientDevice } from "./Fields/ClientDevice";
import { ClientName } from "./Fields/ClientName";
import { useFormContext } from "react-hook-form";
import { DateIssue } from "./Fields/DateIssue";
import { ClientReport } from "./Fields/ClientReport";
import { Services } from "./Fields/Services";
import { TotalValue } from "./Fields/TotalValue";
import { Payment } from "./Fields/Payment";
import { IsGuaranted } from "./Fields/IsGuarantee";
import { genPdf } from "../../api/genPdf";
import { useStatus } from '../../hooks/useStatus';
import { useModal } from "../../hooks/useModal";
import { MdEditDocument } from "react-icons/md";

import { Modal } from "../Modal";
import { TechnicalReport } from "./Fields/technicalReport";
import { DeviceBrand } from "./Fields/deviceBrand";
import { ClientCpf } from "./Fields/clientCpf";
export function Form(){

    const { handleSubmit, reset} = useFormContext();
    const { setIsLoading } = useStatus();
    const { setIsOpen } = useModal();

    const onSubmit = async (data) => {
        console.log('Dados', data)
        setIsLoading(true);
        const osData = data;
        osData.isGuaranted = osData.isGuaranted === "true";
        const resp = await genPdf(osData);
        if(resp.isSucess){
            setIsOpen(true);
            reset();
        } else {
            alert('Erro ao gerar o pdf')
        }
        
        setIsLoading(false);

    };

    return (

        <div className = 'flex flex-col h-screen py-12'>

            <div className = 'border-b pb-2 border-gray-200 '>
                <h1 className = 'text-2xl text-gray-800 font-bold flex items-center gap-2'>
                    <MdEditDocument/>
                    Formulário de garantia
                </h1>
                <p className = ' text-gray-400 rounded-md text-sm'>
                    Saída do arquivo em: C:\Users\usuario\Desktop\Garantias
                </p>
            </div>

            <form
                className = ' flex flex-col flex-1 justify-between overflow-hidden'
                onSubmit={handleSubmit(onSubmit)}
            >

                {/* Quero que aqui o scroll seja aplicado */}
                <div className =  'flex-1 overflow-y-scroll bg-white p-6 shadow-md'>
                    <ClientName />
                    <ClientCpf />
                    <div className = 'flex justify-between gap-4'>
                        <DeviceBrand />
                        <ClientDevice />
                        <DateIssue />
                    </div>
                    <ClientReport />
                    <TechnicalReport />
                    <IsGuaranted />
                    <Services />
                    <TotalValue />
                    <Payment />
                    <Modal />
                </div>

                <Submit />
            </form>

        </div>
    )
}
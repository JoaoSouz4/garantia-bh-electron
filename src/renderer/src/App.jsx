import { Form } from "./components/Form"
import { useForm } from "react-hook-form";
import { FormProvider } from "react-hook-form";
import { ModalProvider } from "./context/ModalContext";
import { StatusProvider } from "./context/StatusContext";

function App() {

  const methods = useForm(
    {
      defaultValues: {
      payments: [{ mode: "", value: ""}],
      isGuaranted: true
      },
      mode: "onSubmit",
    }
  );

  return (
    <StatusProvider>
      <ModalProvider>
        <FormProvider {...methods}>
          <div className = 'overflow-y-hidden bg-slate-100 w-[100dvw] h-[100dvh] flex justify-center items-center pb-6'>
              <Form />
          </div>
        </FormProvider>
      </ModalProvider>
    </StatusProvider>
  )
}

export default App

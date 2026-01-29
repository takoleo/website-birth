import {Outlet} from "react-router-dom";
import ApplicationContextProvider from "@/context/ApplicationContextProvider";
import GlobalApplicationContextProvider from "@/context/global/GlobalApplicationContextProvider.tsx";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
const queryClient = new QueryClient({
    defaultOptions:{
        queries: {
            staleTime: 60000,
        }
    },
});
function App() {

  return (
   <GlobalApplicationContextProvider>
   <ApplicationContextProvider>
       <QueryClientProvider client={queryClient}>
       <main className="min-h-screen bg-blue-200">
           <Outlet />
       </main>
       </QueryClientProvider>
   </ApplicationContextProvider>
   </GlobalApplicationContextProvider>
  )
}
export default App

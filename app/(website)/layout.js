import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import AuthProvider from "../components/auth/AuthProvider";
const WebsiteLayout = ({ children }) => {
    return (
        <>
            <AuthProvider>
                <Header />
                <main>
                    {children}
                </main>
                <Footer />
            </AuthProvider>


        </>
    )
}
export default WebsiteLayout;
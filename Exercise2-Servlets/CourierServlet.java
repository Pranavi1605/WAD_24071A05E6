import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;
public class CourierServlet extends HttpServlet{
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        response.setContentType("text/html");
        PrintWriter out=response.getWriter();
        int weight=Integer.parseInt(request.getParameter("weight"));
        int courierCharges=weight*100;
        out.println("<html><body>");
        out.println("<h1>Weight: "+weight+" kg</h1>");
        out.println("<h1>Courier Charges: "+courierCharges+" INR</h1>");
        out.println("(24071A05E6) (Lakshmi Pranavi)");
        out.println("</body></html>");

    }
}
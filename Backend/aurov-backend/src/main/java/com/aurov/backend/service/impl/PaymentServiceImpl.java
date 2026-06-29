package com.aurov.backend.service.impl;

import com.aurov.backend.dto.*;
import com.aurov.backend.entity.*;
import com.aurov.backend.exception.BadRequestException;
import com.aurov.backend.exception.ResourceNotFoundException;
import com.aurov.backend.mapper.EntityDtoMapper;
import com.aurov.backend.repository.*;
import com.aurov.backend.service.PaymentService;
import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import com.razorpay.Utils;
import lombok.RequiredArgsConstructor;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service @RequiredArgsConstructor
public class PaymentServiceImpl implements PaymentService {
    private final PaymentRepository repo; private final BookingRepository bookingRepo; private final CustomerRepository customerRepo; private final EntityDtoMapper mapper; private final RazorpayClient razorpayClient;
    @Value("${razorpay.key.id}") private String keyId; @Value("${razorpay.key.secret}") private String keySecret; @Value("${razorpay.currency}") private String currency;
    @Override @Transactional public RazorpayOrderResponseDTO createOrder(PaymentRequestDTO r){ Customer c=customerRepo.findById(r.getCustomerId()).orElseThrow(()->new ResourceNotFoundException("Customer not found: "+r.getCustomerId())); Booking b=r.getBookingId()!=null?bookingRepo.findById(r.getBookingId()).orElse(null):null; long paise=r.getAmount().multiply(BigDecimal.valueOf(100)).longValue(); try { JSONObject request=new JSONObject(); request.put("amount", paise); request.put("currency", currency); request.put("receipt", "AUR-"+System.currentTimeMillis()); Order order=razorpayClient.orders.create(request); Payment e=Payment.builder().booking(b).customer(c).amount(r.getAmount()).currency(currency).status(PaymentStatus.CREATED).paymentMode(PaymentMode.RAZORPAY).razorpayOrderId(String.valueOf(order.get("id"))).customerName(r.getCustomerName()!=null?r.getCustomerName():c.getName()).customerEmail(r.getCustomerEmail()!=null?r.getCustomerEmail():c.getEmail()).customerPhone(r.getCustomerPhone()!=null?r.getCustomerPhone():c.getPhone()).build(); repo.save(e); return RazorpayOrderResponseDTO.builder().orderId(String.valueOf(order.get("id"))).amount(paise).currency(currency).key(keyId).build(); } catch(Exception ex){ throw new BadRequestException("Unable to create Razorpay order: "+ex.getMessage()); }}
    @Override @Transactional public PaymentResponseDTO verifyPayment(PaymentVerifyDTO r){ Payment e=repo.findByRazorpayOrderId(r.getRazorpay_order_id()).orElseThrow(()->new ResourceNotFoundException("Payment order not found")); try { JSONObject payload=new JSONObject(); payload.put("razorpay_order_id", r.getRazorpay_order_id()); payload.put("razorpay_payment_id", r.getRazorpay_payment_id()); payload.put("razorpay_signature", r.getRazorpay_signature()); boolean valid=Utils.verifyPaymentSignature(payload, keySecret); e.setRazorpayPaymentId(r.getRazorpay_payment_id()); e.setRazorpaySignature(r.getRazorpay_signature()); e.setStatus(valid?PaymentStatus.VERIFIED:PaymentStatus.FAILED); if(valid && e.getBooking()!=null){ Booking b=e.getBooking(); b.setStatus(BookingStatus.PAYMENT_VERIFIED); b.getProperty().setStatus(PropertyStatus.BOOKED); bookingRepo.save(b); } if(!valid) throw new BadRequestException("Payment signature verification failed"); return mapper.toPayment(repo.save(e)); } catch(BadRequestException ex){ throw ex; } catch(Exception ex){ e.setStatus(PaymentStatus.FAILED); repo.save(e); throw new BadRequestException("Payment verification failed: "+ex.getMessage()); }}
    @Override @Transactional public PaymentResponseDTO create(PaymentRequestDTO r){ Customer c=customerRepo.findById(r.getCustomerId()).orElseThrow(()->new ResourceNotFoundException("Customer not found: "+r.getCustomerId())); Booking b=r.getBookingId()!=null?bookingRepo.findById(r.getBookingId()).orElse(null):null; Payment e=Payment.builder().booking(b).customer(c).amount(r.getAmount()).currency(r.getCurrency()==null?currency:r.getCurrency()).status(r.getStatus()==null?PaymentStatus.PENDING:r.getStatus()).paymentMode(r.getPaymentMode()).razorpayOrderId(r.getRazorpayOrderId()).razorpayPaymentId(r.getRazorpayPaymentId()).razorpaySignature(r.getRazorpaySignature()).customerName(r.getCustomerName()).customerEmail(r.getCustomerEmail()).customerPhone(r.getCustomerPhone()).build(); return mapper.toPayment(repo.save(e));}
    @Override @Transactional public PaymentResponseDTO update(Long id, PaymentRequestDTO r){ Payment e=find(id); e.setAmount(r.getAmount()); e.setCurrency(r.getCurrency()==null?e.getCurrency():r.getCurrency()); if(r.getStatus()!=null)e.setStatus(r.getStatus()); e.setPaymentMode(r.getPaymentMode()); e.setRazorpayPaymentId(r.getRazorpayPaymentId()); e.setRazorpaySignature(r.getRazorpaySignature()); return mapper.toPayment(repo.save(e));}
    @Override @Transactional public void delete(Long id){repo.delete(find(id));}
    @Override public PaymentResponseDTO getById(Long id){return mapper.toPayment(find(id));}
    @Override public List<PaymentResponseDTO> getAll(){return repo.findAll().stream().map(mapper::toPayment).toList();}
    @Override public List<PaymentResponseDTO> getByCustomerId(Long customerId){return repo.findByCustomerId(customerId).stream().map(mapper::toPayment).toList();}
    @Override public List<PaymentResponseDTO> getByBookingId(Long bookingId){return repo.findByBookingId(bookingId).stream().map(mapper::toPayment).toList();}
    private Payment find(Long id){return repo.findById(id).orElseThrow(()->new ResourceNotFoundException("Payment not found: "+id));}
}

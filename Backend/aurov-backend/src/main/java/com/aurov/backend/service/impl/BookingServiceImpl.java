package com.aurov.backend.service.impl;

import com.aurov.backend.dto.*;
import com.aurov.backend.entity.*;
import com.aurov.backend.exception.ResourceNotFoundException;
import com.aurov.backend.mapper.EntityDtoMapper;
import com.aurov.backend.repository.*;
import com.aurov.backend.service.BookingService;
import com.aurov.backend.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.List;

@Service @RequiredArgsConstructor
public class BookingServiceImpl implements BookingService {
    private final BookingRepository repo; private final CustomerRepository customerRepo; private final ProjectRepository projectRepo; private final PropertyRepository propertyRepo; private final UserRepository userRepo; private final EntityDtoMapper mapper; private final NotificationService notificationService;
    @Override @Transactional public BookingResponseDTO create(BookingRequestDTO r){ Customer c=customerRepo.findById(r.getCustomerId()).orElseThrow(()->new ResourceNotFoundException("Customer not found: "+r.getCustomerId())); Project pr=projectRepo.findById(r.getProjectId()).orElseThrow(()->new ResourceNotFoundException("Project not found: "+r.getProjectId())); Property p=propertyRepo.findById(r.getPropertyId()).orElseThrow(()->new ResourceNotFoundException("Property not found: "+r.getPropertyId())); Booking e=Booking.builder().bookingNumber("AUR-BKG-"+System.currentTimeMillis()).customer(c).project(pr).property(p).bookingAmount(r.getBookingAmount()).paymentMode(r.getPaymentMode()).remarks(r.getRemarks()).status(r.getStatus()==null?BookingStatus.ADMIN_REVIEW:r.getStatus()).bookingDate(LocalDateTime.now()).build(); p.setStatus(PropertyStatus.RESERVED); propertyRepo.save(p); e=repo.save(e); notifyAdmins("New Booking", c.getName()+" booked "+p.getUnitNumber(), NotificationType.BOOKING); return mapper.toBooking(e);}
    @Override @Transactional public BookingResponseDTO update(Long id, BookingRequestDTO r){ Booking e=find(id); if(r.getCustomerId()!=null)e.setCustomer(customerRepo.findById(r.getCustomerId()).orElseThrow(()->new ResourceNotFoundException("Customer not found: "+r.getCustomerId()))); if(r.getProjectId()!=null)e.setProject(projectRepo.findById(r.getProjectId()).orElseThrow(()->new ResourceNotFoundException("Project not found: "+r.getProjectId()))); if(r.getPropertyId()!=null)e.setProperty(propertyRepo.findById(r.getPropertyId()).orElseThrow(()->new ResourceNotFoundException("Property not found: "+r.getPropertyId()))); e.setBookingAmount(r.getBookingAmount()); e.setPaymentMode(r.getPaymentMode()); e.setRemarks(r.getRemarks()); if(r.getStatus()!=null)e.setStatus(r.getStatus()); return mapper.toBooking(repo.save(e));}
    @Override @Transactional public BookingResponseDTO updateStatus(Long id, BookingStatus status){ Booking e=find(id); e.setStatus(status); if(status==BookingStatus.CONFIRMED || status==BookingStatus.PAYMENT_VERIFIED){ e.getProperty().setStatus(PropertyStatus.BOOKED); propertyRepo.save(e.getProperty()); } if(status==BookingStatus.REJECTED || status==BookingStatus.CANCELLED){ e.getProperty().setStatus(PropertyStatus.AVAILABLE); propertyRepo.save(e.getProperty()); } return mapper.toBooking(repo.save(e));}
    @Override @Transactional public void delete(Long id){repo.delete(find(id));}
    @Override public BookingResponseDTO getById(Long id){return mapper.toBooking(find(id));}
    @Override public List<BookingResponseDTO> getAll(){return repo.findAll().stream().map(mapper::toBooking).toList();}
    @Override public List<BookingResponseDTO> getByCustomerId(Long customerId){return repo.findByCustomerId(customerId).stream().map(mapper::toBooking).toList();}
    private Booking find(Long id){return repo.findById(id).orElseThrow(()->new ResourceNotFoundException("Booking not found: "+id));}
    private void notifyAdmins(String title,String message, NotificationType type){ userRepo.findByRole(Role.ADMIN).forEach(u->notificationService.create(NotificationRequestDTO.builder().userId(u.getId()).title(title).message(message).type(type).build())); userRepo.findByRole(Role.OPERATIONS_HEAD).forEach(u->notificationService.create(NotificationRequestDTO.builder().userId(u.getId()).title(title).message(message).type(type).build())); }
}

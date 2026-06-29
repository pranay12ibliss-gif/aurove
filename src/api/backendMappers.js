export function enumRoleFromDepartment(value = '') {
  const text = String(value || '').toLowerCase();
  if (text.includes('sales') && text.includes('manager')) return 'SALES_MANAGER';
  if (text.includes('sales')) return 'SALES_EXECUTIVE';
  if (text.includes('marketing') && text.includes('manager')) return 'MARKETING_MANAGER';
  if (text.includes('marketing')) return 'MARKETING_EXECUTIVE';
  if ((text.includes('tele') || text.includes('crm')) && text.includes('manager')) return 'TELECALLER_MANAGER';
  if (text.includes('tele') || text.includes('crm')) return 'TELECALLER_EXECUTIVE';
  if (text.includes('hr') || text.includes('administration')) return 'HR';
  if (text.includes('finance') || text.includes('accounts')) return 'FINANCE';
  if (text.includes('department')) return 'DEPARTMENT_MANAGER';
  if (text.includes('operation')) return 'OPERATIONS_HEAD';
  if (text.includes('managing') || text === 'md') return 'MANAGING_DIRECTOR';
  if (text.includes('admin')) return 'ADMIN';
  return 'SALES_EXECUTIVE';
}

export function normalizeProjectType(value = '') {
  const text = String(value || '').toLowerCase();
  if (text.includes('flat') || text.includes('apartment')) return 'FLAT';
  if (text.includes('villa')) return 'VILLA';
  if (text.includes('farm')) return 'FARMLAND';
  if (text.includes('commercial')) return 'COMMERCIAL';
  if (text.includes('mix')) return 'MIXED';
  return 'PLOT';
}

export function normalizePropertyType(value = '') {
  const type = normalizeProjectType(value);
  return type === 'MIXED' ? 'PLOT' : type;
}

export function mapEmployeeToBackend(input = {}) {
  return {
    employeeCode: input.employeeCode || input.employeeId || input.executiveId || undefined,
    name: input.name || input.employeeName || input.executiveName || 'Employee',
    email: input.email,
    phone: input.phone || input.mobile,
    role: input.role && String(input.role).includes('_') ? input.role : enumRoleFromDepartment(input.role || input.department || input.designation),
    department: input.department || input.role || input.designation,
    managerId: input.managerId ? Number(input.managerId) : undefined,
    createdBy: input.createdBy ? Number(input.createdBy) : undefined,
    active: input.active !== false,
  };
}

export function mapVentureToProject(input = {}) {
  return {
    name: input.name || input.title || input.ventureName || 'Aurov Project',
    description: input.description || input.about || input.details || '',
    location: input.location || input.area || '',
    address: input.address || input.location || '',
    projectType: normalizeProjectType(input.projectType || input.type || input.category),
    layoutImageUrl: input.layoutImageUrl || input.layoutImage || input.layoutUri || input.image || '',
    status: 'ACTIVE',
  };
}

export function mapUnitToProperty(input = {}, projectId) {
  return {
    projectId: Number(projectId || input.projectId || input.ventureId),
    propertyType: normalizePropertyType(input.propertyType || input.unitType || input.type),
    unitNumber: input.unitNumber || input.unitNo || input.plotNumber || input.flatNumber || input.villaNumber || input.title || 'Unit',
    area: String(input.area || input.size || ''),
    facing: input.facing || '',
    price: Number(String(input.price || input.amount || 0).replace(/[^0-9.]/g, '')) || 0,
    status: String(input.status || 'AVAILABLE').toUpperCase().replace(/\s+/g, '_'),
    floorNumber: input.floorNumber || input.floor || '',
    blockName: input.blockName || input.block || '',
    layoutX: Number(input.layoutX ?? input.x ?? 0),
    layoutY: Number(input.layoutY ?? input.y ?? 0),
    layoutWidth: Number(input.layoutWidth ?? input.w ?? input.width ?? 0),
    layoutHeight: Number(input.layoutHeight ?? input.h ?? input.height ?? 0),
    images: Array.isArray(input.images) ? JSON.stringify(input.images) : (input.images || input.image || ''),
  };
}

export function mapBookingToBackend(input = {}) {
  return {
    customerId: Number(input.customerId || input.userId || input.customer?.id),
    projectId: Number(input.projectId || input.ventureId),
    propertyId: Number(input.propertyId || input.unitId || input.plotId || input.flatId || input.villaId),
    bookingAmount: Number(String(input.bookingAmount || input.manualAmount || input.amount || 0).replace(/[^0-9.]/g, '')) || 0,
    paymentMode: String(input.paymentMode || input.mode || 'RAZORPAY').toUpperCase().replace(/\s+/g, '_'),
    remarks: input.remarks || input.notes || '',
    status: 'ADMIN_REVIEW',
  };
}

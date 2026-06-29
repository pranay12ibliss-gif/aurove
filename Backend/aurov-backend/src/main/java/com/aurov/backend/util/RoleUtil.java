package com.aurov.backend.util;

import com.aurov.backend.entity.Role;

public class RoleUtil {
    private RoleUtil() {}

    public static String code(Role role) {
        if (role == null) return "EMP";
        return switch (role) {
            case SALES_MANAGER -> "SM";
            case SALES_EXECUTIVE -> "SE";
            case MARKETING_MANAGER -> "MM";
            case MARKETING_EXECUTIVE -> "ME";
            case TELECALLER_MANAGER -> "TM";
            case TELECALLER_EXECUTIVE -> "TE";
            case HR -> "HR";
            case FINANCE -> "AF";
            case DEPARTMENT_MANAGER -> "DM";
            case OPERATIONS_HEAD -> "OH";
            case MANAGING_DIRECTOR -> "MD";
            case ADMIN -> "AD";
            case CUSTOMER -> "CU";
        };
    }
}

// NOTE: This is a MOCK implementation. In a production app, you would use 'jsonwebtoken' 
// to verify and decode the token, check expiration, and look up the user in the database.

// @desc Checks if the user is authenticated (has a valid token)
exports.protect = (req, res, next) => {
    let token;

    // Check if the token is passed in the Authorization header (Bearer <token>)
    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
        return res.status(401).json({ 
            success: false, 
            message: 'Access Denied: Not authorized, token missing.' 
        });
    }

    // --- MOCK TOKEN VERIFICATION ---
    if (token !== 'mock_admin_token') { 
        return res.status(401).json({ 
            success: false, 
            message: 'Access Denied: Invalid token provided.' 
        });
    }

    // Attach mock user data to the request after successful "verification"
    // This data would normally come from decoding the JWT payload
    req.user = { 
        id: 'admin_tntj_123', 
        role: 'admin', 
        name: 'Super Admin' 
    }; 
    
    console.log(`[AUTH] User ${req.user.id} authenticated.`);
    next();
};

// @desc Checks if the authenticated user has one of the required roles
exports.authorize = (roles) => (req, res, next) => {
    // Check if the user's role (attached by the 'protect' middleware) is in the allowed list
    if (!roles.includes(req.user.role)) {
        return res.status(403).json({
            success: false,
            message: `Forbidden: User role (${req.user.role}) is not authorized to perform this action.`
        });
    }
    console.log(`[AUTH] User ${req.user.id} authorized for roles: ${roles.join(', ')}.`);
    next();
};
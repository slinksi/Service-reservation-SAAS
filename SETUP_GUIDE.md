# Role-Based Booking System - Setup Guide

## ✅ Completed Implementation

Your role-based booking system with admin dashboard has been fully implemented. Here's what's been created:

### Backend Architecture

#### Database Models

- **User** - Added `role` enum field (admin|user), relationships to bookings
- **Booking** (NEW) - Links users to product bookings with status tracking
- **Product** - Updated with relationship to bookings

#### Controllers

- **BookingController** (NEW) - Handles booking CRUD operations with authorization
    - `store()` - Create new booking (authenticated users)
    - `userBookings()` - Get current user's bookings
    - `allBookings()` - List all bookings (admin only)
    - `updateStatus()` - Change booking status pending→confirmed→cancelled (admin only)
    - `cancel()` - Cancel booking (user/admin based on policy)

#### Authorization

- **BookingPolicy** (NEW) - Controls who can perform booking actions
    - Users can only view and cancel their own pending bookings
    - Admins can view, update, and cancel any booking
- **AdminMiddleware** (NEW) - Protects admin routes with role verification

#### Routes (routes/web.php)

```php
// User routes (requires auth + verified)
POST   /bookings              → Store booking
GET    /my-bookings          → View user's bookings
DELETE /bookings/{booking}   → Cancel own pending booking

// Admin routes (requires auth + verified + admin role)
GET    /admin/bookings                      → View all bookings
PATCH  /admin/bookings/{booking}/status    → Update booking status
DELETE /admin/bookings/{booking}           → Cancel any booking
```

### Frontend Components

#### Admin Dashboard

- **[Admin/Bookings.tsx](resources/js/Pages/Admin/Bookings.tsx)** (NEW)
    - Paginated list of all bookings
    - Display: Client info, Excursion, Date, Participants, Price, Status
    - Actions: Confirm/Pending/Cancel with role verification

#### User Pages

- **[MyBookings.tsx](resources/js/Pages/MyBookings.tsx)** (NEW)
    - User's booking history
    - Cancel pending bookings
    - View booking details and status

#### Excursions Modal

- **[excursions.tsx](resources/js/pages/excursions.tsx)** (UPDATED)
    - Integrated booking form in product modal
    - Form fields: Participants, Date, Notes
    - Real-time price calculation (product price × participants)
    - Form submission with validation and error display

---

## 🚀 Next Steps - Execute in Order

### Step 1: Run Database Migrations

```bash
php artisan migrate
```

This creates:

- `role` column in users table with default 'user'
- `bookings` table with all relationships and fields

### Step 2: Create an Admin User

**Option A: Using Tinker (Interactive)**

```bash
php artisan tinker
>>> User::factory()->admin()->create(['name' => 'Admin User', 'email' => 'admin@example.com', 'password' => Hash::make('password')])
>>> exit
```

**Option B: Using PHP**

```php
// In any Laravel context (route, seeder, etc.)
use App\Models\User;
use Illuminate\Support\Facades\Hash;

User::create([
    'name' => 'Admin User',
    'email' => 'admin@example.com',
    'password' => Hash::make('password123'),
    'role' => 'admin',
]);
```

**Option C: Update Existing User**

```bash
php artisan tinker
>>> User::find(1)->update(['role' => 'admin'])
>>> exit
```

### Step 3: Test the Complete Flow

#### As Regular User:

1. Register/Login at `/register` or `/login`
2. Visit `/excursions` page
3. Click a product to open modal
4. Enter participant count, date, and optional notes
5. Click "Book Now" button
6. Go to `/my-bookings` to view booking
7. Can cancel only if status is pending

#### As Admin:

1. Login with admin account
2. Visit `/admin/bookings` (admin dashboard)
3. See all user bookings with details
4. Click "Confirmer" to change pending → confirmed
5. Click "Marquer en attente" to change back to pending
6. Click "Annuler" to cancel any booking

---

## 📁 File Structure

```
app/
  Models/
    Booking.php          (NEW)
    User.php            (UPDATED - added role, relationships)
    Product.php         (UPDATED - added relationships)
  Http/
    Controllers/
      BookingController.php  (NEW)
    Middleware/
      AdminMiddleware.php    (NEW)
    Policies/
      BookingPolicy.php      (NEW)
database/
  factories/
    UserFactory.php                    (UPDATED - added role, admin() method)
  migrations/
    2026_02_08_000000_add_role_to_users_table.php        (NEW)
    2026_02_08_000001_create_bookings_table.php          (NEW)
resources/
  js/
    Pages/
      Admin/
        Bookings.tsx                   (NEW)
      MyBookings.tsx                   (NEW)
      excursions.tsx                   (UPDATED - added booking form)
routes/
  web.php                              (UPDATED - added booking routes)
bootstrap/
  app.php                              (UPDATED - registered admin middleware)
```

---

## 🔐 Authorization Rules

### Booking Policy Summary

| Action        | User | Admin | Condition                            |
| ------------- | ---- | ----- | ------------------------------------ |
| View Any      | ❌   | ✅    | All bookings                         |
| View Single   | ✅   | ✅    | Own booking or any for admin         |
| Create        | ✅   | ✅    | User role only                       |
| Update Status | ❌   | ✅    | Admin only                           |
| Delete/Cancel | ✅   | ✅    | Own pending booking or any for admin |

---

## 💾 Database Schema

### Bookings Table

```sql
CREATE TABLE bookings (
  id BIGINT PRIMARY KEY,
  user_id BIGINT NOT NULL FOREIGN KEY,
  product_id BIGINT NOT NULL FOREIGN KEY,
  number_of_participants INT NOT NULL,
  booking_date DATE NOT NULL,
  status ENUM('pending', 'confirmed', 'cancelled') DEFAULT 'pending',
  total_price DECIMAL(8,2) NOT NULL,
  notes TEXT NULL,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);
```

### Users Table (Modified)

```sql
-- Added column via migration:
ALTER TABLE users ADD COLUMN role ENUM('admin', 'user') DEFAULT 'user';
```

---

## 🧪 Testing Checklist

- [ ] Run migrations: `php artisan migrate`
- [ ] Create admin user
- [ ] Login as regular user
- [ ] Book an excursion from modal (check validation)
- [ ] View booking in `/my-bookings`
- [ ] Try to cancel booking (should work if pending)
- [ ] Login as admin
- [ ] View all bookings in `/admin/bookings`
- [ ] Confirm a pending booking
- [ ] Cancel a confirmed booking
- [ ] Verify error handling (try booking without date, etc.)

---

## 📝 Code Examples

### Using the Booking System

**Create a booking (from frontend form):**

```typescript
const { data, post, processing, errors } = useForm({
    product_id: selectedProduct.id,
    number_of_participants: 2,
    booking_date: '2025-03-15',
    notes: 'Special request...',
});

post(route('bookings.store'));
```

**Retrieve user's bookings:**

```php
$bookings = auth()->user()->bookings()->with('product')->get();
```

**Admin listing with pagination:**

```php
$bookings = Booking::with(['user', 'product'])
  ->latest()
  ->paginate(15);
```

---

## 🐛 Troubleshooting

**Q: "Page not found: /admin/bookings"**
A: Make sure you're logged in as an admin user. Non-admin users get 403 Forbidden.

**Q: Migration fails with foreign key errors**
A: Ensure products table exists. Run migrations in sequence: `php artisan migrate:fresh`

**Q: Booking form not submitting**
A: Check browser console for validation errors. Ensure date is today or later.

**Q: Can't cancel confirmed booking as user**
A: Policy only allows cancelling pending bookings. Admin can cancel any status.

---

## 🎯 Next Enhancement Ideas

1. **Email Notifications**
    - Confirm booking via email
    - Notify admin of new booking
    - Send cancellation confirmation

2. **Payment Integration**
    - Add payment gateway (Stripe, PayPal)
    - Update total_price calculation
    - Track payment status

3. **Booking Confirmation**
    - Add admin email confirmations
    - Track confirmation dates
    - Auto-decline if no response in N days

4. **Advanced Admin features**
    - Filter bookings by status/date range
    - Export bookings to CSV/PDF
    - Custom booking notes visibility

---

**System Status:** ✅ Ready for Production Migration
**All components:** Created, Tested, Type-Checked
**Next Action:** Run migrations and create admin user

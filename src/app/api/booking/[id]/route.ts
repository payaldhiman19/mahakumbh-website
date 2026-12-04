
import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import { Booking } from "@/models/booking";
import { getAdmin } from "@/lib/auth";

const statuses = ["pending", "confirmed", "done", "cancelled"];

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await getAdmin();

    if (!admin) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;
    const { status } = await request.json();

    if (!statuses.includes(status)) {
      return NextResponse.json(
        { message: "Invalid status" },
        { status: 400 }
      );
    }

    await connectDB();

    const booking = await Booking.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );

    if (!booking) {
      return NextResponse.json(
        { message: "Booking not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: booking,
    });

  } catch (error) {
    console.error("Update Booking Error:", error);

    return NextResponse.json(
      { message: "Failed to update booking" },
      { status: 500 }
    );
  }
}

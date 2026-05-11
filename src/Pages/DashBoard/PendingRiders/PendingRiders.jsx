import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

const PendingRiders = () => {
    const [riders, setRiders] = useState([]);
    const [selectedRider, setSelectedRider] = useState(null);

    // 🔥 load pending riders
    const loadRiders = async () => {
        try {
            const { data } = await axios.get(
                "http://localhost:5000/riders?status=pending"
            );
            setRiders(data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        loadRiders();
    }, []);

    // 🔥 approve rider
    const handleApprove = async (id) => {
        try {
            const result = await Swal.fire({
                title: "Approve this rider?",
                text: "This rider will become active",
                icon: "question",
                showCancelButton: true,
                confirmButtonText: "Yes, Approve",
            });

            if (result.isConfirmed) {
                await axios.patch(`http://localhost:5000/riders/${id}`, {
                    status: "active",
                });

                Swal.fire("Approved!", "Rider has been activated", "success");

                setRiders(riders.filter((r) => r._id !== id));
                setSelectedRider(null);
            }
        } catch (error) {
            Swal.fire("Error", "Something went wrong", "error");
        }
    };

    // 🔥 cancel rider
    const handleCancel = async (id) => {
        try {
            const result = await Swal.fire({
                title: "Reject this application?",
                text: "This cannot be undone",
                icon: "warning",
                showCancelButton: true,
                confirmButtonText: "Yes, Reject",
            });

            if (result.isConfirmed) {
                await axios.delete(`http://localhost:5000/riders/${id}`);

                Swal.fire("Rejected!", "Application removed", "success");

                setRiders(riders.filter((r) => r._id !== id));
                setSelectedRider(null);
            }
        } catch (error) {
            Swal.fire("Error", "Something went wrong", "error");
        }
    };

    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold mb-4">Pending Riders</h2>

            {/* TABLE */}
            <div className="overflow-x-auto">
                <table className="table w-full bg-white shadow-md rounded-lg">
                    <thead>
                        <tr className="bg-gray-100">
                            <th>Name</th>
                            <th>Email</th>
                            <th>Region</th>
                            <th>Phone</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {riders.map((rider) => (
                            <tr key={rider._id}>
                                <td>{rider.name}</td>
                                <td>{rider.email}</td>
                                <td>{rider.region}</td>
                                <td>{rider.phone}</td>

                                <td className="flex gap-2">
                                    <button
                                        onClick={() => setSelectedRider(rider)}
                                        className="btn btn-sm btn-info"
                                    >
                                        View
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* MODAL */}
            {selectedRider && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <div className="bg-white w-[500px] p-6 rounded-xl shadow-xl">

                        <h2 className="text-xl font-bold mb-4">Rider Details</h2>

                        <div className="space-y-2 text-sm">
                            <p><b>Name:</b> {selectedRider.name}</p>
                            <p><b>Email:</b> {selectedRider.email}</p>
                            <p><b>Phone:</b> {selectedRider.phone}</p>
                            <p><b>Region:</b> {selectedRider.region}</p>
                            <p><b>District:</b> {selectedRider.district}</p>
                            <p><b>NID:</b> {selectedRider.nid}</p>
                            <p><b>Bike:</b> {selectedRider.bike}</p>
                            <p><b>License:</b> {selectedRider.license}</p>
                            <p><b>About:</b> {selectedRider.about}</p>
                            <p><b>Status:</b> {selectedRider.status}</p>
                        </div>

                        {/* ACTION BUTTONS */}
                        <div className="flex justify-between mt-6">
                            <button
                                onClick={() => handleCancel(selectedRider._id)}
                                className="btn btn-error btn-sm"
                            >
                                Reject
                            </button>

                            <button
                                onClick={() => handleApprove(selectedRider._id)}
                                className="btn btn-success btn-sm"
                            >
                                Approve
                            </button>
                        </div>

                        <button
                            onClick={() => setSelectedRider(null)}
                            className="btn btn-sm mt-4 w-full"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PendingRiders;
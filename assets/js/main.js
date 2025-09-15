// ===============================
// DELETE DRUG
// ===============================
document.querySelectorAll("#delete_drug").forEach((form) => {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const id = form.getAttribute("data-id");

    if (!confirm("Are you sure you want to delete this drug?")) return;

    try {
      const res = await fetch(`/api/drugs/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        alert("Drug deleted successfully!");
        window.location.reload();
      } else {
        const err = await res.json();
        alert(`Error: ${err.message}`);
      }
    } catch (error) {
      console.error(error);
      alert("Failed to delete drug!");
    }
  });
});

// ===============================
// UPDATE DRUG
// ===============================
const updateForm = document.getElementById("update_drug");
if (updateForm) {
  updateForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const id = updateForm.getAttribute("data-id");

    const formData = new FormData(updateForm);
    const data = Object.fromEntries(formData.entries());

    try {
      const res = await fetch(`/api/drugs/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        alert("Drug updated successfully!");
        window.location.href = "/manage";
      } else {
        const err = await res.json();
        alert(`Error: ${err.message}`);
      }
    } catch (error) {
      console.error(error);
      alert("Update failed!");
    }
  });
}

// ===============================
// PURCHASE DRUG
// ===============================
document.querySelectorAll(".purchase-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const id = btn.getAttribute("data-id");

    const quantity = prompt("Enter quantity to purchase:");
    if (!quantity || isNaN(quantity) || quantity <= 0) {
      alert("Invalid quantity!");
      return;
    }

    try {
      const res = await fetch(`/api/drugs/${id}/purchase`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity: Number(quantity) }),
      });

      if (res.ok) {
        alert("Purchase successful!");
        window.location.reload();
      } else {
        const err = await res.json();
        alert(`Error: ${err.message}`);
      }
    } catch (error) {
      console.error(error);
      alert("Purchase failed!");
    }
  });
});
$(document).ready(function () {
  $(".delete").on("click", function () {
    const id = $(this).attr("data-id");

    if (confirm("Are you sure you want to delete this drug?")) {
      $.ajax({
        url: `/api/drugs/${id}`,
        type: "DELETE",
        success: function (result) {
          alert("Drug deleted successfully!");
          location.reload();
        },
        error: function (err) {
          alert("Error deleting drug");
          console.error(err);
        }
      });
    }
  });
});
// Handle update drug form
$("#update_drug").submit(function (event) {
  event.preventDefault();

  const id = $("#drugId").val(); // hidden input chứa id thuốc
  const formData = {
    name: $("#name").val(),
    dosage: $("#dosage").val(),
    card: $("#card").val(),
    pack: $("#pack").val(),
    perDay: $("#perDay").val()
  };

  $.ajax({
    url: `/api/drugs/${id}`,
    type: "PUT",
    data: formData,
    success: function (result) {
      alert("Drug updated successfully!");
      window.location.href = "/manage"; // quay lại trang manage
    },
    error: function (err) {
      alert("Error updating drug");
      console.error(err);
    }
  });
});



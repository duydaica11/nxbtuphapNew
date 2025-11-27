export const ORDER_STATUS = {
	ORDER_PENDING: "A",
	ORDER_COMPLETE: "O",
	ORDER_CONFIRM: "C",
	ORDER_CANCEL: "D",
	ORDER_PAYMENT: "P"
}

export const ORDER_STATUS_BADGE = {
	[ORDER_STATUS.ORDER_PENDING]: "Chờ xác nhận",
	[ORDER_STATUS.ORDER_CONFIRM]: "Xác nhận",
	[ORDER_STATUS.ORDER_COMPLETE]: "Thành công",
	[ORDER_STATUS.ORDER_CANCEL]: "Huỷ",
	[ORDER_STATUS.ORDER_PAYMENT]: "Đã Thanh Toán"
}

export const NXBSERVER_URL = "http://nhaxuatbantuphap-btp.vn:8000/api"
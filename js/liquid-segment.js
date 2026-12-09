// js/liquid-segment.js
window.liquidSegment = function (config = {}) {
    return {
        pillX: 4,
        pillW: 0,
        ready: false,
        isDragging: false,
        pointerDown: false,
        pointerId: null,
        startX: 0,
        startY: 0,
        grabOffset: 0,
        wasDragged: false,
        canScrollLeft: false,
        canScrollRight: false,
        _resizeHandler: null,

        getValue() {
            return typeof config.getValue === 'function' ? config.getValue() : '';
        },

        setValue(val) {
            if (typeof config.setValue === 'function') {
                config.setValue(val);
            }
        },

        init() {
            this._resizeHandler = () => {
                this.syncPill(false);
                this.updateScrollHints();
            };
            window.addEventListener('resize', this._resizeHandler, { passive: true });

            if (document.fonts && document.fonts.ready) {
                document.fonts.ready.then(() => {
                    this.syncPill(false);
                    this.updateScrollHints();
                }).catch(() => {});
            }

            this.$watch(() => this.getValue(), () => {
                if (!this.isDragging) {
                    this.$nextTick(() => this.syncPill(true));
                }
            });

            this.$watch('activeMenu', (menu) => {
                if (menu === 'dashboard' || menu === 'wa_logs') {
                    this.$nextTick(() => {
                        this.syncPill(false);
                        this.updateScrollHints();
                    });
                    setTimeout(() => {
                        this.syncPill(false);
                        this.updateScrollHints();
                    }, 70);
                }
            });

            this.$watch('isModalAjukanOpen', (open) => {
                if (open) {
                    this.$nextTick(() => {
                        this.syncPill(false);
                        this.updateScrollHints();
                    });
                    setTimeout(() => {
                        this.syncPill(false);
                        this.updateScrollHints();
                    }, 80);
                }
            });

            this.$watch('role', (r) => {
                if (r !== null) {
                    this.$nextTick(() => {
                        this.syncPill(false);
                        this.updateScrollHints();
                    });
                    setTimeout(() => {
                        this.syncPill(false);
                        this.updateScrollHints();
                    }, 100);
                }
            });

            this.$nextTick(() => {
                this.syncPill(false);
                this.updateScrollHints();
            });
            setTimeout(() => {
                this.syncPill(false);
                this.updateScrollHints();
            }, 100);
        },

        destroy() {
            if (this._resizeHandler) {
                window.removeEventListener('resize', this._resizeHandler);
                this._resizeHandler = null;
            }
        },

        updateScrollHints() {
            const scroller = this.$refs?.scroller || this.$refs?.track?.parentElement;
            if (!scroller) return;
            const maxScroll = scroller.scrollWidth - scroller.clientWidth;
            this.canScrollLeft = scroller.scrollLeft > 4;
            this.canScrollRight = maxScroll > 6 && scroller.scrollLeft < (maxScroll - 4);
        },

        scrollByAmount(direction) {
            const scroller = this.$refs?.scroller || this.$refs?.track?.parentElement;
            if (!scroller) return;
            const step = Math.max(150, Math.round(scroller.clientWidth * 0.6));
            scroller.scrollBy({ left: direction * step, behavior: 'smooth' });
            setTimeout(() => this.updateScrollHints(), 280);
        },

        getButtons() {
            const track = this.$refs?.track;
            if (!track) return [];
            return Array.from(track.querySelectorAll('[data-seg-val]'));
        },

        syncPill(scrollIntoView = false) {
            const track = this.$refs?.track;
            if (!track) return;
            const currentVal = String(this.getValue());
            const buttons = this.getButtons();
            const activeBtn = buttons.find((b) => b.dataset.segVal === currentVal) || buttons[0];
            if (!activeBtn) return;

            const width = activeBtn.offsetWidth;
            const left = activeBtn.offsetLeft;
            if (width > 0) {
                this.pillX = left;
                this.pillW = width;
                this.ready = true;
                if (scrollIntoView && typeof activeBtn.scrollIntoView === 'function') {
                    try {
                        activeBtn.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
                        setTimeout(() => this.updateScrollHints(), 260);
                    } catch (e) {}
                }
            }
        },

        select(val) {
            if (this.wasDragged) return;
            this.setValue(val);
            this.$nextTick(() => this.syncPill(true));
        },

        onPointerDown(e) {
            if (e.pointerType === 'mouse' && e.button !== 0) return;
            const track = this.$refs?.track;
            if (!track) return;

            const rect = track.getBoundingClientRect();
            const localX = e.clientX - rect.left;
            const onPill = localX >= this.pillX && localX <= (this.pillX + this.pillW);

            if (e.pointerType === 'touch' && !onPill) {
                return;
            }

            this.pointerDown = true;
            this.isDragging = false;
            this.wasDragged = false;
            this.pointerId = e.pointerId;
            this.startX = e.clientX;
            this.startY = e.clientY;
            this.grabOffset = onPill ? (localX - this.pillX) : (this.pillW / 2);
        },

        onPointerMove(e) {
            if (!this.pointerDown || e.pointerId !== this.pointerId) return;
            const dx = e.clientX - this.startX;
            const dy = e.clientY - this.startY;

            if (!this.isDragging) {
                if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
                    this.pointerDown = false;
                    this.pointerId = null;
                    return;
                }
                if (Math.abs(dx) > 6 && Math.abs(dx) >= Math.abs(dy)) {
                    this.isDragging = true;
                    this.wasDragged = true;
                    try {
                        this.$refs?.track?.setPointerCapture?.(e.pointerId);
                    } catch (err) {}
                } else {
                    return;
                }
            }

            const track = this.$refs?.track;
            if (!track) return;
            const rect = track.getBoundingClientRect();
            const localX = e.clientX - rect.left;
            const buttons = this.getButtons();
            if (!buttons.length) return;

            let targetBtn = buttons.find((b) => localX >= b.offsetLeft && localX <= (b.offsetLeft + b.offsetWidth));
            if (!targetBtn) {
                targetBtn = buttons.reduce((nearest, b) => {
                    const center = b.offsetLeft + b.offsetWidth / 2;
                    const nearestCenter = nearest.offsetLeft + nearest.offsetWidth / 2;
                    return Math.abs(localX - center) < Math.abs(localX - nearestCenter) ? b : nearest;
                }, buttons[0]);
            }

            if (targetBtn) {
                const targetW = targetBtn.offsetWidth;
                if (targetW > 0) this.pillW = targetW;
                const nextVal = targetBtn.dataset.segVal;
                if (nextVal !== undefined && nextVal !== String(this.getValue())) {
                    this.setValue(nextVal);
                }
            }

            const minX = 4;
            const maxX = Math.max(minX, track.clientWidth - this.pillW - 4);
            this.pillX = Math.min(maxX, Math.max(minX, localX - this.grabOffset));

            const scroller = this.$refs?.scroller || track.parentElement;
            if (scroller && scroller.scrollWidth > scroller.clientWidth) {
                const sRect = scroller.getBoundingClientRect();
                if (e.clientX > sRect.right - 36) {
                    scroller.scrollLeft += 12;
                    this.updateScrollHints();
                } else if (e.clientX < sRect.left + 36) {
                    scroller.scrollLeft -= 12;
                    this.updateScrollHints();
                }
            }
        },

        onPointerUp(e) {
            if (!this.pointerDown || (e && e.pointerId !== this.pointerId)) return;
            const didDrag = this.isDragging;
            try {
                if (this.pointerId !== null) {
                    this.$refs?.track?.releasePointerCapture?.(this.pointerId);
                }
            } catch (err) {}

            this.pointerDown = false;
            this.isDragging = false;
            this.pointerId = null;

            if (didDrag) {
                this.$nextTick(() => this.syncPill(true));
                setTimeout(() => {
                    this.wasDragged = false;
                }, 60);
            }
        }
    };
};

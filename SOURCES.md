# المصادر والتبسيط — SOURCES

لكل محطة: ما المرجع الذي تستند إليه، وما الذي تم تبسيطه أو إسقاطه. المصادر مذكورة بالنص كما تظهر داخل المحطة.
For each station: the reference it rests on, and what has been simplified or left out. Sources are quoted as they appear inside the station.


## أساسيات الطيران · Flight foundations

### 1. الوزن والدفع المطلوب للتحويم / Weight and the thrust needed to hover
- **المعادلة / Equation:** `T = m · g ; T_rotor = T / n`
- **المصدر / Source:** FAA, Pilot Handbook of Aeronautical Knowledge (FAA-H-8083-25B), ch. 4 "Principles of Flight"; Newton second law.
- **ما تم تبسيطه / Simplified:** Still air, thrust perfectly vertical, four equal rotors. No tilt, no wind, no frame losses.

### 2. حمولة القرص: كم نيوتن على كل متر مربع / Disk loading: newtons per square metre of rotor
- **المعادلة / Equation:** `A = n · π · R² ; DL = T / A`
- **المصدر / Source:** Leishman, Principles of Helicopter Aerodynamics, 2nd ed., section 2.2 (disk loading); reference values from published specs of the Robinson R22 and the DJI Mavic 2.
- **ما تم تبسيطه / Simplified:** The whole disk counts as thrust area although the blades cover a small part of it; that is the momentum-theory definition, not the real blade shape.

### 3. نظرية الزخم: كم سرعة يكتسبها الهواء / Momentum theory: how fast the air is pushed down
- **المعادلة / Equation:** `T = 2 · ρ · A · v_i² ; v_i = sqrt(T / (2·ρ·A))`
- **المصدر / Source:** Leishman, sections 2.2-2.3 (actuator disk and momentum theory); Seddon and Newman, Basic Helicopter Aerodynamics, ch. 2.
- **ما تم تبسيطه / Simplified:** Actuator-disk model: zero thickness, inviscid air, uniform thrust, no swirl in the wake.

### 4. القدرة المثالية للتحويم / Ideal power to hover
- **المعادلة / Equation:** `P_ideal = T^(3/2) / sqrt(2·ρ·A)`
- **المصدر / Source:** Leishman, section 2.3, ideal power in hover (eq. 2.31).
- **ما تم تبسيطه / Simplified:** Ideal power only: no blade drag and no motor loss. Real power is always higher, and the gap is the next station.

### 5. معامل الجدارة: كم تخسر مقابل المثالي / Figure of merit: what a real rotor loses
- **المعادلة / Equation:** `FM = P_ideal / P_actual ; P_actual = P_ideal / FM`
- **المصدر / Source:** Leishman, section 2.5 and fig. 2.10 (figure of merit, typically 0.6-0.8 for small rotors).
- **ما تم تبسيطه / Simplified:** All losses are folded into one number. In reality they split into blade drag, wake swirl and non-uniform inflow, each varying with thrust.

### 6. كثافة الهواء مع الارتفاع / Air density with altitude
- **المعادلة / Equation:** `p = p0·(1 − 2.2557e-5·h)^5.2559 ; ρ = ρ0·(1 − 2.2557e-5·h)^4.2559`
- **المصدر / Source:** ICAO Doc 7488, Manual of the ICAO Standard Atmosphere, 1993 (troposphere constants 2.2557e-5 and 4.2559).
- **ما تم تبسيطه / Simplified:** International Standard Atmosphere: zero humidity, temperature dropping 6.5 degrees per 1000 m. Humid air is slightly lighter and is not counted.

### 7. اتزان القوى عند الميل / Force balance when the craft tilts
- **المعادلة / Equation:** `T·cosθ = m·g ; T = m·g / cosθ ; a = g·tanθ`
- **المصدر / Source:** FAA PHAK ch. 4 (forces in flight); rigid-body force balance.
- **ما تم تبسيطه / Simplified:** Balance in still air with a steady velocity direction. Reality adds drag that grows with tilt, and side slip.

### 8. سرعة طرف الريشة ورقم ماخ / Blade tip speed and tip Mach
- **المعادلة / Equation:** `v_tip = 2·π·n·R / 60 ; a = sqrt(γ·R_gas·T) ; M_tip = v_tip / a`
- **المصدر / Source:** Leishman, sections 2.6 and 6.2 (tip compressibility and Mach limits); ideal-gas speed of sound with gamma 1.4.
- **ما تم تبسيطه / Simplified:** Speed of sound from the ideal gas, and blade speed taken at the tip only, although the spanwise distribution is not uniform.

### 9. مقاومة الجسم في الهواء / Body drag through the air
- **المعادلة / Equation:** `f = Cd · A ; D = ½·ρ·f·v² ; P = D·v = ½·ρ·f·v³`
- **المصدر / Source:** Anderson, Fundamentals of Aerodynamics, ch. 1 (drag equation); Hoerner, Fluid-Dynamic Drag, for equivalent flat-plate areas.
- **ما تم تبسيطه / Simplified:** A fixed equivalent area, so the shape does not change with speed. In reality the drag coefficient varies with Reynolds number and attitude.

### 10. القدرة الزائدة ومعدل الصعود / Excess power and climb rate
- **المعادلة / Equation:** `P_hover = T^(3/2) / (FM·sqrt(2·ρ·A)) ; v_climb = (P_avail − P_hover) / (m·g)`
- **المصدر / Source:** FAA PHAK ch. 5 (performance) and ch. 4 (excess power); hover power from Leishman section 2.3.
- **ما تم تبسيطه / Simplified:** All excess power becomes climb, with no extra rotor loss in the climb and no change in motor efficiency with load.


## الدفع والمراوح · Thrust and propellers

### 11. الدفع يتناسب مع مربع سرعة الدوران / Thrust rises with the square of rotor speed
- **المعادلة / Equation:** `T = C_T · ρ · A · (Ω·R)² ; Ω = 2·π·n / 60`
- **المصدر / Source:** Leishman, Principles of Helicopter Aerodynamics, section 2.6 (thrust coefficient form); C_T values for small multirotor rotors from published prop tests.
- **ما تم تبسيطه / Simplified:** The thrust coefficient is held constant with rpm, which it is not in reality; it shifts slightly with Reynolds number and inflow angle.

### 12. العزم والقدرة على العمود / Torque and shaft power
- **المعادلة / Equation:** `P = Q · Ω ; Q = P / Ω`
- **المصدر / Source:** Rotational mechanics: P = Q times omega. Leishman, section 2.4 (rotor power and torque).
- **ما تم تبسيطه / Simplified:** Shaft power is fixed with no transmission loss, and torque is spread evenly along the blade.

### 13. سلسلة الكفاءة: من البطارية إلى الدفع / Efficiency chain from battery to thrust
- **المعادلة / Equation:** `η_total = η_esc · η_motor · FM ; P_in = P_ideal / η_total`
- **المصدر / Source:** Typical component efficiencies from hobby motor and ESC datasheets (motor 80-90 percent, ESC 95-98 percent); rotor FM from Leishman section 2.5.
- **ما تم تبسيطه / Simplified:** Each stage has a fixed efficiency independent of load and temperature. In reality motor efficiency falls at high current.

### 14. المحرك: Kv والتيار والعزم / The motor: Kv, current and torque
- **المعادلة / Equation:** `Kt = 9.549 / Kv ; Q = Kt · (I − I0) ; I = (V − Ω/Kv) / R`
- **المصدر / Source:** Standard DC motor model (Kt = 9.549/Kv, back-EMF and winding resistance); hobby motor test data for 900-1000 Kv class motors.
- **ما تم تبسيطه / Simplified:** A linear motor: torque proportional to current with no magnetic saturation, and resistance fixed with temperature.

### 15. تيار البطارية وC-rate والهبوط في الجهد / Battery current, C-rate and voltage sag
- **المعادلة / Equation:** `I = P / (V · η) ; V_load = V_nom − I·R_pack ; C-rate = I / capacity`
- **المصدر / Source:** Typical Li-ion/LiPo cell internal resistance 10-25 milliohms; C-rate definitions from battery manufacturer datasheets.
- **ما تم تبسيطه / Simplified:** Internal resistance is constant and does not change with temperature or age, and discharge is uniform.

### 16. خلط المحركات: كيف تصدر الأوامر / Motor mixing: how a command becomes thrust
- **المعادلة / Equation:** `T_i = T0 + k_r·r·s_i + k_p·p·a_i + k_y·y·d_i`
- **المصدر / Source:** Standard quad-X mixing matrix as documented in ArduPilot and PX4 flight-controller references.
- **ما تم تبسيطه / Simplified:** Linear fixed mixing with four identical rotors. In reality each rotor has a slightly different thrust curve.

### 17. انحراف الطائرة: توازن عزم المراوح / Yaw: balancing rotor torque
- **المعادلة / Equation:** `Q_i = P_i / Ω ; Q_yaw = Σ Q_CW − Σ Q_CCW ; α = Q_yaw / I_z`
- **المصدر / Source:** Rotor torque from shaft power over angular speed; yaw control by torque difference as in Leishman section 2.4 and quadrotor control literature.
- **ما تم تبسيطه / Simplified:** Drag torque fixed with thrust, constant yaw inertia, and no wind effect.

### 18. الصلابة النسبية وقدرة السحب / Solidity and profile power
- **المعادلة / Equation:** `σ = N·c / (π·R) ; P0 = (σ·Cd0/8)·ρ·A·(Ω·R)³`
- **المصدر / Source:** Leishman, section 2.5 (profile power, solidity definition and typical Cd0 values).
- **ما تم تبسيطه / Simplified:** Blade drag is taken with a constant coefficient along the span, ignoring compressibility and three-dimensional tip effects.

### 19. زاوية الهجوم على الريشة / Angle of attack along the blade
- **المعادلة / Equation:** `W = Ω · 0.75·R ; φ = atan(v_i / W) ; α = θ − φ ; L′ = ½·ρ·W²·c·Cl`
- **المصدر / Source:** Leishman, section 3.3 (blade element theory, inflow angle and section lift); thin-airfoil lift slope 2 pi per radian approximated as 5.7.
- **ما تم تبسيطه / Simplified:** One section at 75 percent radius with uniform induced velocity. A real blade is twisted and every section differs.

### 20. نسبة التقدم وكفاءة المروحة / Advance ratio and propeller efficiency
- **المعادلة / Equation:** `J = V / (n · D) ; η = J · C_T / C_P`
- **المصدر / Source:** Leishman, section 2.6 and 4.2 (advance ratio, propeller efficiency); typical small-prop C_T and C_P ranges from UIUC propeller database.
- **ما تم تبسيطه / Simplified:** Thrust and power coefficients are held constant with advance ratio, which they are not; both vary with J itself.


## الطاقة والبطاريات · Energy and batteries

### 21. طاقة البطارية ومدة التحويم / Battery energy and hover time
- **المعادلة / Equation:** `E = V · C   [Wh] ; t = E · k_usable / P_hover`
- **المصدر / Source:** Battery energy definition (Wh = V x Ah); usable-depth guidance of 80 percent from Li-ion pack manufacturer datasheets.
- **ما تم تبسيطه / Simplified:** Power fixed for the whole flight and voltage flat until cutoff. In reality voltage sags and power drifts as the pack drains.

### 22. منحنى تفريغ البطارية / The battery discharge curve
- **المعادلة / Equation:** `V(S) = 3.0 + 1.2·S − 0.35·S³ ; V_load = V(S) − I·R_cell`
- **المصدر / Source:** Typical Li-ion discharge curve shape from cell datasheets; 3.3 V per cell cutoff and 15 milliohm internal resistance are representative values.
- **ما تم تبسيطه / Simplified:** One empirical curve fitted to a generic lithium cell, ignoring temperature, age and cell-to-cell imbalance.

### 23. حرارة البطارية والمقاومة الداخلية / Battery heat from internal resistance
- **المعادلة / Equation:** `P_heat = I² · R_pack ; ΔT_steady = P_heat / (h·A) ; T(t) = T_amb + ΔT·(1 − e^(−t/τ))`
- **المصدر / Source:** Joule heating (I squared R); thermal time constants for small Li-ion packs from battery-pack thermal studies.
- **ما تم تبسيطه / Simplified:** Fixed thermal conductance with no airflow cooling, and resistance independent of temperature. In reality resistance rises with heat and accelerates the climb.

### 24. وزن البطارية ومدة الطيران / Battery weight against flight time
- **المعادلة / Equation:** `t = (e·m_b·k) / P_hover(m0 + m_b) ; P_hover ∝ (m0 + m_b)^(3/2)`
- **المصدر / Source:** Momentum-theory hover power from Leishman section 2.3; specific energy of current Li-ion cells 150-250 Wh/kg from manufacturer datasheets.
- **ما تم تبسيطه / Simplified:** Specific energy held constant with pack size, and frame and payload unchanged. In reality large packs are relatively heavier and thermally worse.

### 25. زمن الشحن ومعدل C / Charging time and C-rate
- **المعادلة / Equation:** `t = ΔC / (I_charge) ; C-rate = I / C`
- **المصدر / Source:** Constant-current charging model; 1C as the usual safe fast-charge limit from Li-ion cell datasheets.
- **ما تم تبسيطه / Simplified:** Constant current for the whole charge with no constant-voltage tail and no charger loss. In reality the last 20 percent takes much longer.

### 26. طاقة الصعود والهبوط / Energy spent climbing and descending
- **المعادلة / Equation:** `P_climb = P_hover + m·g·v / η ; E = P_climb · t_climb`
- **المصدر / Source:** Climb power from energy conservation (m g v over efficiency); hover power from Leishman section 2.3.
- **ما تم تبسيطه / Simplified:** No descent loss and no energy recovery, with efficiency fixed across power. In reality a vertical descent also costs power because the rotor works in rising air.

### 27. منحنى القدرة في الطيران الأمامي / The power curve in forward flight
- **المعادلة / Equation:** `P(V) = T·(V/2 + √(V²/4 + v_h²))/FM + ½·ρ·f·V³`
- **المصدر / Source:** Glauert induced-power form and parasite power from Leishman sections 2.3 and 5.2; the missing translational-lift dip is documented in the same chapter.
- **ما تم تبسيطه / Simplified:** Induced power from actuator-disk theory with no translational lift, wake swirl or body tilt, which is why the real dip in the curve does not appear.

### 28. أقصى مدة طيران وأقصى مدى / Best endurance and best range
- **المعادلة / Equation:** `t(V) = E / P(V) ; R(V) = V · E / P(V)`
- **المصدر / Source:** Range equation for a battery aircraft from the power curve (Leishman sections 5.2-5.3); the separation of best-endurance and best-range speeds is classical.
- **ما تم تبسيطه / Simplified:** Fixed energy, no wind, and no effect of the aircraft getting lighter as the pack drains. In reality it does get lighter.

### 29. عمر البطارية ودورات الشحن / Battery life across charge cycles
- **المعادلة / Equation:** `C(n) = C0 · (1 − a·n·(DoD)^k) ; معامل التدهور يزيد مع الحرارة`
- **المصدر / Source:** Li-ion cycle-life behaviour (capacity to 80 percent of initial) from cell datasheet cycling data; the DoD exponent is representative, not a universal constant.
- **ما تم تبسيطه / Simplified:** A simple empirical decay model with no detailed chemistry, no fast-charge effect and no long-term storage effect.

### 30. لماذا البطارية تقصر الرحلة: مقارنة الطاقة النوعية / Why batteries shorten flights: specific energy compared
- **المعادلة / Equation:** `E_useful = e · η_chain ; زمن = E_useful · m / P`
- **المصدر / Source:** Specific energy values: Li-ion 150-250 Wh/kg and petrol about 12 kWh/kg from standard references; engine efficiency ranges from thermodynamics texts and fuel-cell datasheets.
- **ما تم تبسيطه / Simplified:** A fixed efficiency per source, ignoring engine, tank and cooling mass. In reality a petrol engine adds substantial weight.


## المدى والرياح · Range and wind

### 31. المدى من الطاقة المتاحة / Range from available energy
- **المعادلة / Equation:** `R = V · E_usable / P(V)`
- **المصدر / Source:** Range equation for battery-electric aircraft from the power curve; Leishman sections 5.2-5.3.
- **ما تم تبسيطه / Simplified:** Fixed energy, no wind, and constant weight during the flight.

### 32. المدى مع الريح / Range with wind
- **المعادلة / Equation:** `V_g = V_air ± V_wind ; R = V_g · E / P(V_air)`
- **المصدر / Source:** Ground-speed and range relations for aircraft in wind; the asymmetry of headwind and tailwind is standard flight-planning practice (FAA PHAK ch. 16).
- **ما تم تبسيطه / Simplified:** A constant horizontal wind at all altitudes, with no crab angle and no extra power from crosswind.

### 33. مثلث السرعات وزاوية الانحراف / The wind triangle and crab angle
- **المعادلة / Equation:** `ψ = asin(V_w·sin(θ_w) / V_air) ; V_g = V_air·cos ψ + V_w·cos θ_w`
- **المصدر / Source:** Wind-triangle solution from standard navigation texts (FAA PHAK ch. 16, navigation).
- **ما تم تبسيطه / Simplified:** Constant wind in speed and direction, with no variation with altitude or turbulence.

### 34. هل تكفي البطارية للعودة؟ / Will the battery get you home?
- **المعادلة / Equation:** `E_need = d · P(V) / V ; E_left = E_used_frac · E_total`
- **المصدر / Source:** Return-to-home energy planning from the power curve; 20 percent reserve is common operator practice and appears in several UAV operating manuals.
- **ما تم تبسيطه / Simplified:** Constant speed and altitude on the way home, steady wind, with no climb or manoeuvre allowance.

### 35. القدرة الإضافية للحفاظ على السرعة الأرضية / Extra power to hold ground speed in wind
- **المعادلة / Equation:** `V_air = V_ground + V_wind ; P = ½·ρ·f·V_air³ + P_induced`
- **المصدر / Source:** Cubic drag power from Anderson, Fundamentals of Aerodynamics ch. 1; wind correction from standard flight planning.
- **ما تم تبسيطه / Simplified:** Drag power only; induced power is held constant with horizontal wind, which is an approximation.

### 36. احتياطي الطاقة وقرار الهبوط / Energy reserve and the landing decision
- **المعادلة / Equation:** `E(t) = E0 − P·t/3600 ; E_reserve = k·E0`
- **المصدر / Source:** Reserve policy of 15-25 percent appears in UAV operating manuals and in manned-aircraft fuel-reserve rules (FAA 14 CFR 91.151 uses 20 minutes for VFR day).
- **ما تم تبسيطه / Simplified:** Constant power with energy falling linearly; in reality power drifts up slightly as voltage falls.

### 37. الريح الرأسية ومعدل الصعود / Vertical wind and climb rate
- **المعادلة / Equation:** `v_ground = v_climb + w ; P = P_hover + m·g·v_climb / η`
- **المصدر / Source:** Climb power from energy conservation; vertical-wind effects as treated in soaring and UAV flight dynamics texts.
- **ما تم تبسيطه / Simplified:** Uniform vertical wind with no thermals or ground-proximity vortices.

### 38. الانحراف التراكمي وتصحيح المسار / Cross-track drift and correction
- **المعادلة / Equation:** `e(t) = V_cross · t ; بعد التصحيح: e ≤ V_cross · T_corr`
- **المصدر / Source:** Cross-track error growth from dead-reckoning and periodic position-fix navigation, as in standard navigation texts and UAV guidance literature.
- **ما تم تبسيطه / Simplified:** Instantaneous perfect correction with no sensing delay and steady wind. In reality GPS lag adds drift between corrections.


## الحمولة والأداء · Payload and performance

### 39. الحمولة والقدرة: لماذا تتضاعف المشكلة / Payload and power: why the penalty is steep
- **المعادلة / Equation:** `P_hover ∝ (m0 + m_p)^(3/2) ; ΔP/P = (1 + m_p/m0)^(3/2) − 1`
- **المصدر / Source:** Momentum-theory hover power, P proportional to T to the 3/2, from Leishman section 2.3.
- **ما تم تبسيطه / Simplified:** Rotors and frame unchanged with payload, and mass distributed evenly.

### 40. الحمولة ومدة الطيران / Payload against flight time
- **المعادلة / Equation:** `t = E_usable / P_hover(m0 + m_p)`
- **المصدر / Source:** Hover power from momentum theory (Leishman section 2.3); endurance as energy over power.
- **ما تم تبسيطه / Simplified:** Power constant over time, with no drag increase from payload in forward flight.

### 41. هامش الدفع: كم تحتاج فوق الوزن / Thrust margin above weight
- **المعادلة / Equation:** `k = T_max / (m·g) ; Tilt limit: θ_max = acos(1/k)`
- **المصدر / Source:** Thrust-to-weight practice for multirotors from UAV design texts; the tilt limit follows from T cos(theta) = W.
- **ما تم تبسيطه / Simplified:** Maximum thrust available at any tilt with no loss as the craft tilts. In reality available thrust falls with inflow speed.

### 42. الصعود مع الحمولة / Climbing with payload
- **المعادلة / Equation:** `v = (P_avail − P_hover(m)) / (m·g)`
- **المصدر / Source:** Climb from excess power (FAA PHAK ch. 4-5); hover power from Leishman section 2.3.
- **ما تم تبسيطه / Simplified:** Available power fixed with load, ignoring motor efficiency loss at high current.

### 43. مركز الثقل وحدود الاتزان / Centre of gravity and its limits
- **المعادلة / Equation:** `x_cg = Σ(m_i·x_i) / Σ m_i ; حد الأمان: |x_cg − x_geo| ≤ 0.05·L`
- **المصدر / Source:** Centre-of-gravity calculation from basic statics; the 5 percent of rotor spacing band is representative of multirotor tuning guidance.
- **ما تم تبسيطه / Simplified:** Mass lumped at single points, with no inertia or height term. In reality a high payload raises the centre of gravity.

### 44. توزيع الحمل على المراوح / Load sharing between rotors
- **المعادلة / Equation:** `T_front = W·(0.5 + x/L) ; T_rear = W·(0.5 − x/L)`
- **المصدر / Source:** Moment balance about the lateral axis; the same relation appears in multirotor CG tuning guides.
- **ما تم تبسيطه / Simplified:** Static distribution with identical rotors and no control response.

### 45. سقف الارتفاع والقدرة المتاحة / Altitude ceiling from available power
- **المعادلة / Equation:** `P_hover(h) = T^(3/2) / (FM·√(2·ρ(h)·A)) ; ρ(h) من الجدول القياسي`
- **المصدر / Source:** ISA density from ICAO Doc 7488; hover power from Leishman section 2.3; the ceiling definition follows standard aircraft performance practice.
- **ما تم تبسيطه / Simplified:** Available power constant with altitude and standard temperature. In reality the electric motor also loses power with altitude.

### 46. أقصى سرعة: عندما يتساوى الدفع مع السحب / Maximum speed when thrust meets drag
- **المعادلة / Equation:** `T·sinθ_max = ½·ρ·f·V² ; θ_max = acos(m·g / T_max)`
- **المصدر / Source:** Thrust and drag balance from basic flight mechanics (FAA PHAK ch. 4); equivalent flat-plate drag from Hoerner.
- **ما تم تبسيطه / Simplified:** Drag from a constant equivalent area, ignoring rotor drag and thrust loss with inflow speed.


## الاستقرار والتحكم · Stability and control

### 47. استجابة نظام من الدرجة الثانية / Response of a second-order system
- **المعادلة / Equation:** `y(t) = 1 − e^(−ζωt)·(cos(ω_d t) + ζ/√(1−ζ²)·sin(ω_d t)) ; ω_d = ω·√(1−ζ²)`
- **المصدر / Source:** Standard second-order step response (Ogata, Modern Control Engineering, ch. 5); overshoot and settling formulas from the same source.
- **ما تم تبسيطه / Simplified:** A linear second-order system with no delay or saturation. In reality motors saturate and sensors add lag.

### 48. ماذا يفعل كل حد في PID / What each PID term does
- **المعادلة / Equation:** `u = Kp·e + Ki·∫e dt + Kd·de/dt`
- **المصدر / Source:** PID structure from Ogata, Modern Control Engineering; discrete simulation with dt of 5 ms, same as a 200 Hz flight loop.
- **ما تم تبسيطه / Simplified:** A simple second-order plant with no sensor lag, noise or command rate limit.

### 49. عزم القصور والتسارع الزاوي / Moment of inertia and angular acceleration
- **المعادلة / Equation:** `I = m · k² ; α = τ / I = ΔT · L / I`
- **المصدر / Source:** Rigid-body inertia from standard mechanics; the radius-of-gyration fraction for a quad frame is representative of measured values.
- **ما تم تبسيطه / Simplified:** Mass spread on a ring of fixed radius, ignoring battery mass at the centre and rotor inertia.

### 50. معدل الدوران الأقصى والتخميد / Maximum rotation rate and damping
- **المعادلة / Equation:** `ω_max = τ / b ; ω(t) = ω_max·(1 − e^(−t·b/I))`
- **المصدر / Source:** First-order rotational response with aerodynamic damping; typical multirotor roll rates from flight-controller logs and tuning guides.
- **ما تم تبسيطه / Simplified:** Linear constant damping, ignoring variation with tilt and motor saturation.

### 51. تأخير الحلقة وهامش الطور / Loop delay and phase margin
- **المعادلة / Equation:** `φ_lag = 360° · f · T_d ; PM = PM0 − φ_lag`
- **المصدر / Source:** Phase lag of a pure time delay and phase-margin stability criterion from Ogata, Modern Control Engineering, ch. 7.
- **ما تم تبسيطه / Simplified:** Constant delay independent of frequency in a linear system. In reality filters add delay that grows with frequency.

### 52. رنين الهيكل وتردد المراوح / Frame resonance and blade-pass frequency
- **المعادلة / Equation:** `f_bp = n_rpm/60 · N_blades ; A = 1 / |1 − (f_bp/f_n)²|`
- **المصدر / Source:** Resonance amplification of a single-degree-of-freedom system (Meirovitch, Fundamentals of Vibrations); blade-pass frequency as used in rotor vibration analysis.
- **ما تم تبسيطه / Simplified:** A single-degree-of-freedom system with no damping. In reality a frame has several modes and each arm has its own.

### 53. تشبع المحركات عند الأمر الكبير / Motor saturation on a large command
- **المعادلة / Equation:** `T_i = T0 ± Δ ; T_max = k·(m·g)/4 ; scale = min(1, T_max / max(T_i))`
- **المصدر / Source:** Control allocation with saturation is standard in multirotor control literature (e.g. Mahony, Kumar and Corke, "Multirotor Aerial Vehicles", IEEE RAM 2012).
- **ما تم تبسيطه / Simplified:** A fixed ceiling per rotor independent of inflow, with clipping spread evenly.

### 54. رفض الاضطراب: كم تقاوم الريح / Disturbance rejection: how much wind it fights
- **المعادلة / Equation:** `τ_wind = ½·ρ·V²·A·h ; θ_error = τ_wind / K`
- **المصدر / Source:** Drag force from Anderson, Fundamentals of Aerodynamics ch. 1; steady-state error of a proportional loop from Ogata.
- **ما تم تبسيطه / Simplified:** Steady wind on a flat surface with a linear loop and no delay. In reality wind is gusty and sensors add lag.

### 55. معدل تحديث الحلقة وتأخير العينة / Loop update rate and sample delay
- **المعادلة / Equation:** `T_delay = 1 / (2·f_s) ; φ_lag = 360° · f_c · T_delay`
- **المصدر / Source:** Zero-order-hold equivalent delay of half a sample period, standard in digital control (Astrom and Wittenmark, Computer-Controlled Systems).
- **ما تم تبسيطه / Simplified:** Sampling delay only, ignoring sensor, filter and computation delay.

### 56. تثبيت الموقع وضوضاء GPS / Position hold and GPS noise
- **المعادلة / Equation:** `σ_hold ≈ σ_gps · √(1 − α) ; α معامل الفلتر`
- **المصدر / Source:** GPS horizontal accuracy as HDOP times UERE, standard in GNSS texts (e.g. Kaplan and Hegarty, Understanding GPS); 95 percent circle factor 2.45 for two dimensions.
- **ما تم تبسيطه / Simplified:** White independent noise, ignoring slow GPS bias drift and multipath near buildings.


## الملاحة وGPS · Navigation and GPS

### 57. دقة GPS: HDOP مضروب في خطأ المدى / GPS accuracy: HDOP times range error
- **المعادلة / Equation:** `σ_h = HDOP · UERE ; R95 = 2.45 · σ_h`
- **المصدر / Source:** HDOP times UERE as the horizontal accuracy model, from Kaplan and Hegarty, Understanding GPS; 2.45 sigma for the 95 percent 2D circle.
- **ما تم تبسيطه / Simplified:** Circular symmetric error, ignoring low-elevation satellites and multipath.

### 58. CEP ودائرة الثقة / CEP and the confidence circle
- **المعادلة / Equation:** `CEP = 1.177·σ ; R95 = 2.448·σ ; R99 = 3.035·σ`
- **المصدر / Source:** CEP, R95 and R99 coefficients for a circular normal distribution, as tabulated in GNSS references (Kaplan and Hegarty).
- **ما تم تبسيطه / Simplified:** A Rayleigh distribution symmetric in both axes, ignoring systematic bias and altitude.

### 59. المسافة بين نقطتين على الأرض / Distance between two points on the ground
- **المعادلة / Equation:** `a = sin²(Δφ/2) + cosφ₁·cosφ₂·sin²(Δλ/2) ; d = 2R·asin(√a)`
- **المصدر / Source:** Haversine formula and initial-bearing formula from standard geodesy references (Sinnott, "Virtues of the Haversine", Sky and Telescope, 1984).
- **ما تم تبسيطه / Simplified:** A perfect sphere of 6371 km radius, ignoring the real shape and altitude.

### 60. السياج الجغرافي ومسافة العودة / Geofence and return distance
- **المعادلة / Equation:** `d_react = V · t_react ; d_brake = V² / (2·a) ; d_min = d_react + d_brake`
- **المصدر / Source:** Reaction plus braking distance from basic kinematics; geofence action design as described in UAV autopilot documentation (ArduPilot and PX4 fence behaviour).
- **ما تم تبسيطه / Simplified:** Constant deceleration with a straight-line stop, ignoring turn time and wind.

### 61. نقاط الطريق وزمن المسار / Waypoints and the time to fly them
- **المعادلة / Equation:** `T = Σ d_i / V + n_turn · t_turn`
- **المصدر / Source:** Mission time as sum of leg times plus turn allowance, standard in UAV mission planning (ArduPilot and PX4 mission documentation).
- **ما تم تبسيطه / Simplified:** Constant speed with a fixed turn time, ignoring acceleration and braking at each point.

### 62. الارتفاع: بارومتر أم GPS؟ / Altitude: barometer or GPS?
- **المعادلة / Equation:** `Δh ≈ −Δp / (ρ·g) ≈ 8.4 m لكل hPa ; σ_v(GPS) ≈ 2.5·σ_h`
- **المصدر / Source:** Barometric formula scale of about 8.4 m per hPa at sea level from the ISA; GPS vertical error typically 1.5-3 times horizontal in GNSS references.
- **ما تم تبسيطه / Simplified:** Dry air at constant temperature with a uniform pressure change. In reality fronts and wind change the reading unevenly.

### 63. الانحراف المغناطيسي وخطأ الاتجاه / Magnetic declination and heading error
- **المعادلة / Equation:** `ψ_true = ψ_magnetic + δ ; e = d · tan(δ)`
- **المصدر / Source:** Declination correction from standard navigation texts; the 2026 value for Cairo is about 4.5 degrees east according to NOAA and IGRF geomagnetic models.
- **ما تم تبسيطه / Simplified:** Constant declination over the area and a straight route with no wind. In reality declination varies and compass error adds to it.

### 64. انجراف حساس الحركة / Inertial sensor drift
- **المعادلة / Equation:** `ψ(t) = ∫(ω + b) dt = ψ_true + b·t`
- **المصدر / Source:** Integration drift of a rate gyro; complementary and Kalman fusion of gyro with compass and GPS as described in Mahony et al. and standard inertial navigation texts (Titterton and Weston).
- **ما تم تبسيطه / Simplified:** Constant bias with perfect instantaneous correction. In reality bias changes with temperature and the compass has its own error.


## الاتصال والفيديو · Link and video

### 65. فقد المسار الحر: كم تضعف الإشارة / Free-space path loss: how much signal is lost
- **المعادلة / Equation:** `FSPL(dB) = 32.44 + 20·log₁₀(d_km) + 20·log₁₀(f_MHz)`
- **المصدر / Source:** Free-space path loss formula in the form used in ITU-R P.525 and standard radio engineering texts (Friis transmission equation).
- **ما تم تبسيطه / Simplified:** Free space with no obstacles, reflections or absorption. In reality buildings and trees absorb more at higher frequencies.

### 66. مدى الوصلة: من القدرة إلى المسافة / Link range: from power to distance
- **المعادلة / Equation:** `P_rx = P_tx + G_tx + G_rx − FSPL − L_misc ; margin = P_rx − S_rx`
- **المصدر / Source:** Link budget from the Friis equation; receiver sensitivity and 10 dB margin as design practice in UAV data-link references.
- **ما تم تبسيطه / Simplified:** Direct line of sight in free space with fixed sensitivity. In reality obstacles, reflections and interference cut the range.

### 67. RSSI والحساسية: متى تنقطع الإشارة / RSSI and sensitivity: when the link drops
- **المعادلة / Equation:** `RSSI = P_tx + G − FSPL ; حزم مفقودة عندما RSSI < S + 10`
- **المصدر / Source:** Link budget and sensitivity thresholds as used in UAV telemetry radio datasheets (e.g. SiK radio and similar 2.4 GHz modules).
- **ما تم تبسيطه / Simplified:** Free-space loss only, ignoring interference, multipath and absorption.

### 68. معدل الفيديو والمدى / Video bitrate against range
- **المعادلة / Equation:** `R = W · log₂(1 + SNR) ; SNR = P_rx − N`
- **المصدر / Source:** Shannon-Hartley capacity and thermal noise floor of -174 dBm/Hz from standard communications theory (Shannon 1948; ITU-R recommendations).
- **ما تم تبسيطه / Simplified:** Shannon capacity with no practical coding, retransmission or other users on the channel.

### 69. ميزانية زمن الوصول من الأمر إلى الحركة / Latency budget from stick to motion
- **المعادلة / Equation:** `T_total = Σ T_i`
- **المصدر / Source:** Typical component latencies from flight-controller and radio datasheets; the operator-perceived lag budget follows UAV teleoperation literature.
- **ما تم تبسيطه / Simplified:** Fixed delay per stage, ignoring network jitter, packet loss and retransmission.

### 70. كسب الهوائي وعرض الحزمة / Antenna gain and beamwidth
- **المعادلة / Equation:** `G ≈ 10·log₁₀(41253 / (θ_h·θ_v)) ; θ ≈ 70·λ / D`
- **المصدر / Source:** Aperture antenna gain and beamwidth approximations from standard antenna texts (Balanis, Antenna Theory).
- **ما تم تبسيطه / Simplified:** An aperture approximation with no side lobes, polarisation or mismatch loss.

### 71. 2.4 أم 5.8 جيجاهرتز؟ / 2.4 or 5.8 GHz?
- **المعادلة / Equation:** `ΔL = 20·log₁₀(f₂/f₁) ; R₂/R₁ = f₁/f₂`
- **المصدر / Source:** Path-loss difference between bands from ITU-R P.525; 2.4 GHz and 5.8 GHz as the common UAV control and video bands in radio datasheets.
- **ما تم تبسيطه / Simplified:** Free-space loss only, ignoring obstacle penetration and Wi-Fi interference.

### 72. فقدان الوصلة: ماذا يحدث بعدها / Link loss: what happens next
- **المعادلة / Equation:** `d = V · (t_detect + t_failsafe)`
- **المصدر / Source:** Failsafe behaviour as documented in ArduPilot and PX4 failsafe configuration guides; the distance relation is simple kinematics.
- **ما تم تبسيطه / Simplified:** Constant speed during the loss, ignoring the turn back and altitude.


## الحساسات والتصوير · Sensors and imaging

### 73. الدقة الأرضية للصورة GSD / Ground sample distance
- **المعادلة / Equation:** `GSD = (H · p) / f`
- **المصدر / Source:** GSD relation from photogrammetry texts (e.g. Lillesand, Remote Sensing and Image Interpretation); pixel pitch values from common drone camera specifications.
- **ما تم تبسيطه / Simplified:** A vertical camera over flat ground, ignoring lens distortion and tilt.

### 74. مساحة الصورة على الأرض / The image footprint
- **المعادلة / Equation:** `W = 2·H·tan(HFOV/2) ; A = W · W·(9/16)`
- **المصدر / Source:** Field-of-view footprint geometry from photogrammetry and camera calibration texts; typical drone camera HFOV values from manufacturer specifications.
- **ما تم تبسيطه / Simplified:** Flat ground, an undistorted lens and a perfectly vertical camera.

### 75. التداخل الأمامي والجانبي وتخطيط المسار / Front and side overlap and flight-line spacing
- **المعادلة / Equation:** `spacing = W·(1 − overlap_side) ; step = H_img·(1 − overlap_front)`
- **المصدر / Source:** Overlap and spacing relations from photogrammetry practice (USGS and Pix4D survey guidance); typical overlap values 70-80 percent front and 60-70 percent side.
- **ما تم تبسيطه / Simplified:** Flat ground and straight lines, ignoring turn time between lines and wind.

### 76. زمن المسح الجوي / Survey flight time
- **المعادلة / Equation:** `t = (lines · length) / V + turns ; t_img = images / rate`
- **المصدر / Source:** Survey path and time relations from photogrammetric mission planning guidance (Pix4D and USGS documentation).
- **ما تم تبسيطه / Simplified:** A square block with parallel lines, ignoring take-off, landing and altitude changes.

### 77. دقة العمق من صورتين / Depth accuracy from two images
- **المعادلة / Equation:** `σ_z = (z² · σ_d) / (f · B)`
- **المصدر / Source:** Stereo depth error relation from photogrammetry and computer vision texts (Hartley and Zisserman, Multiple View Geometry).
- **ما تم تبسيطه / Simplified:** Two parallel cameras with no rotation and good texture, ignoring distortion and slip.

### 78. الليدار: النقاط في الثانية والتغطية / LiDAR: points per second and coverage
- **المعادلة / Equation:** `density = rate / (V · w)`
- **المصدر / Source:** LiDAR point density relation from airborne laser scanning texts; point rates for current UAV LiDAR units from manufacturer datasheets.
- **ما تم تبسيطه / Simplified:** A uniform scan pattern with no line overlap, ignoring multiple returns and incidence angle.

### 79. ضوضاء حساس الحركة / Inertial sensor noise
- **المعادلة / Equation:** `σ_avg = σ / √N ; bias لا يتغير مع N`
- **المصدر / Source:** Averaging of independent samples; accelerometer noise and bias specifications from typical IMU datasheets (e.g. InvenSense MPU-6000 class).
- **ما تم تبسيطه / Simplified:** White noise and constant bias, ignoring random-walk noise and the temperature dependence of bias.

### 80. الكاميرا الحرارية: حجم البكسل الحراري / Thermal camera: the instantaneous field of view
- **المعادلة / Equation:** `IFOV = p / f   [mrad] ; GSD_th = IFOV · H`
- **المصدر / Source:** IFOV and thermal GSD relations from thermal imaging texts (FLIR technical notes); detector pitch values from common 640x512 thermal cores.
- **ما تم تبسيطه / Simplified:** A square pixel footprint, ignoring heat spreading in the target and thermal contrast.

### 81. زمن الاستدلال على الحاسوب المصغر / Inference time on a small computer
- **المعادلة / Equation:** `fps = 1000 / (t_infer + t_pre) ; تأخير = 1/fps`
- **المصدر / Source:** Frame rate and latency relation from embedded vision practice; inference times for small single-board computers with mobile-class neural networks.
- **ما تم تبسيطه / Simplified:** Constant time per frame, ignoring thermal throttling, cooling and model switching.

### 82. تحريف العدسة وتصحيحه / Lens distortion and its correction
- **المعادلة / Equation:** `r_corrected = r·(1 + k₁·r² + k₂·r⁴)`
- **المصدر / Source:** Brown-Conrady radial distortion model as used in OpenCV and photogrammetric calibration (Brown 1971).
- **ما تم تبسيطه / Simplified:** Radial distortion only, with no tangential term and no axis tilt. A real lens needs a full calibration.


## اللوائح والسلامة · Regulations and safety

### 83. حد الارتفاع: 400 قدم / The altitude limit: 400 feet
- **المعادلة / Equation:** `h_max = 400 ft = 121.9 m AGL ; h_clearance = h_max − obstacle`
- **المصدر / Source:** FAA 14 CFR 107.51(b) (400 ft AGL) and 107.51(d) (400 ft within 400 ft of a structure); metric conversion exact. Verify the current rule text before flying.
- **ما تم تبسيطه / Simplified:** The limit assumed the same everywhere, which it is not: some countries allow different limits and airports impose lower ones.

### 84. حد السرعة: 100 ميل في الساعة / The speed limit: 100 miles per hour
- **المعادلة / Equation:** `v_max = 100 mph = 87 kt = 44.7 m/s`
- **المصدر / Source:** FAA 14 CFR 107.51(a) (87 knots ground speed); exact conversions to m/s and km/h. Verify current text before flying.
- **ما تم تبسيطه / Simplified:** One limit for all aircraft, ignoring lower local limits and wind added to ground speed.

### 85. مدى الرؤية: 3 أميال / Visual range: 3 statute miles
- **المعادلة / Equation:** `d_vis = 3 SM = 4.83 km ; الحجم الزاوي = D / d`
- **المصدر / Source:** FAA 14 CFR 107.31 (visual line of sight) and 107.51(c) (3 statute miles flight visibility). Verify current text before flying.
- **ما تم تبسيطه / Simplified:** Visibility from angular size alone, ignoring contrast, lighting and sky background.

### 86. المسافة من السحاب / Distance from clouds
- **المعادلة / Equation:** `500 ft تحت السحاب = 152.4 m ; 2000 ft أفقيًا = 609.6 m`
- **المصدر / Source:** FAA 14 CFR 107.51(c): 500 ft below and 2000 ft horizontally from clouds; metric conversions exact. Verify current text before flying.
- **ما تم تبسيطه / Simplified:** A flat cloud base, ignoring broken cloud and horizontal visibility.

### 87. الفئة المفتوحة الأوروبية: 120 مترًا و25 كجم / The European open category: 120 m and 25 kg
- **المعادلة / Equation:** `m ≤ 25 kg · h ≤ 120 m · VLOS`
- **المصدر / Source:** Commission Implementing Regulation (EU) 2019/947, open category: 25 kg MTOM, 120 m, visual line of sight. Verify the current text before flying.
- **ما تم تبسيطه / Simplified:** Simplified limits, ignoring the detail of the A1, A2 and A3 subcategories and pilot certificates.

### 88. مصر: التصاريح قبل الطيران / Egypt: permits before flight
- **المعادلة / Equation:** `تصريح مسبق + منطقة مسموحة + مسافة من المطار`
- **المصدر / Source:** Egyptian civil aviation and NTRA permitting practice for unmanned aircraft; no public text is quoted here. Confirm current requirements with the authority before flying.
- **ما تم تبسيطه / Simplified:** The figures here are a planning rule of thumb, not a legal text. The actual limits come with the permit itself.

### 89. التسجيل والهوية الرقمية / Registration and remote identification
- **المعادلة / Equation:** `m ≥ 250 g ⇒ تسجيل + بث هوية`
- **المصدر / Source:** EU Regulation 2019/947 and FAA 14 CFR Part 48 registration threshold of 250 g; remote identification under FAA Part 89 (effective 2023). Verify current text before flying.
- **ما تم تبسيطه / Simplified:** All-up mass includes the battery, ignoring accessories and differences between countries.

### 90. الطيران الليلي والإضاءة / Night flying and lighting
- **المعادلة / Equation:** `t_end = sunset + 30 min (civil twilight)`
- **المصدر / Source:** FAA 14 CFR 107.29 (operations at night with anti-collision lighting) and 107.31 visibility; civil twilight definition from the US Naval Observatory. Verify current text before flying.
- **ما تم تبسيطه / Simplified:** One sunset on one date at one latitude, ignoring the real civil twilight and seasons.


## التشغيل والصيانة · Operations and maintenance

### 91. فحص ما قبل الطيران / The pre-flight check
- **المعادلة / Equation:** `t_check = Σ t_i ; t_total = t_check + t_flight`
- **المصدر / Source:** Pre-flight checklist practice from UAV operating manuals and manned-aviation checklist discipline (FAA AC 120-71 on normal checklists).
- **ما تم تبسيطه / Simplified:** Equal time per item, ignoring checks that need tools or measurements.

### 92. تكلفة البطارية لكل رحلة / Battery cost per flight
- **المعادلة / Equation:** `cost_per_flight = price / cycles_to_80% ; total = cost_per_flight · flights_per_year`
- **المصدر / Source:** Cycle life to 80 percent capacity from Li-ion cell datasheets; cost-per-flight accounting as used in UAV operating cost models.
- **ما تم تبسيطه / Simplified:** Life depends on cycles alone, ignoring depth of discharge, heat and price changes.

### 93. الاهتزاز ومعايير القياس / Vibration and the measurement standard
- **المعادلة / Equation:** `v_rms = A · 2π·f / √2 ; حيث A الإزاحة بالمتر`
- **المصدر / Source:** ISO 10816-1 vibration severity bands for small machines; velocity RMS from sinusoidal displacement.
- **ما تم تبسيطه / Simplified:** Sinusoidal vibration at a single frequency, ignoring the spectrum and measurement direction.

### 94. حرارة المحرك والتيار / Motor temperature and current
- **المعادلة / Equation:** `P_loss = I²·R ; ΔT = P_loss·R_th ; T(t) = T_amb + ΔT(1 − e^(−t/τ))`
- **المصدر / Source:** Joule heating and first-order thermal model; magnet temperature limits for neodymium motors from motor datasheets (typically 80-150 C depending on grade).
- **ما تم تبسيطه / Simplified:** Winding resistance independent of temperature, fixed cooling, and no ESC heat.

### 95. حجم سجل الطيران / Flight log size
- **المعادلة / Equation:** `bytes = rate · fields · bytes_per_field · t ; MB = bytes / 1e6`
- **المصدر / Source:** Log size relation from flight-controller logging documentation (ArduPilot and PX4 log formats use 4-byte floats per field).
- **ما تم تبسيطه / Simplified:** Every field four bytes with no compression or header, and logging never pauses.

### 96. الطقس وحدود التشغيل / Weather and operating limits
- **المعادلة / Equation:** `V_ground_home = V_cruise − V_wind ; هامش = V_ground_home / V_cruise`
- **المصدر / Source:** Wind margin practice from UAV operations manuals; the 30 percent rule of thumb is common operator guidance, not a regulatory figure.
- **ما تم تبسيطه / Simplified:** A steady horizontal wind, ignoring directional gusts, turbulence and rain.

### 97. تخزين البطارية / Storing the battery
- **المعادلة / Equation:** `V_storage ≈ 3.80 V/cell ; SoC ≈ 40–60%`
- **المصدر / Source:** Storage-voltage guidance of about 3.8 V per cell from Li-ion cell datasheets and battery university references; calendar-ageing dependence on state of charge from published cell studies.
- **ما تم تبسيطه / Simplified:** An empirical fade model, ignoring temperature, humidity and overcharge.

### 98. تكلفة الساعة الطيران / Cost per flight hour
- **المعادلة / Equation:** `cost/h = Σ(component cost / component life hours)`
- **المصدر / Source:** Cost-per-hour accounting from UAV operating cost models; cycle life and prop wear intervals from manufacturer recommendations.
- **ما تم تبسيطه / Simplified:** Fixed component costs excluding the aircraft price, depreciation and operator time.

### 99. طاقة الاصطدام / Impact energy
- **المعادلة / Equation:** `E = ½·m·v²`
- **المصدر / Source:** Kinetic energy relation; 80 J threshold as used in several national drone safety discussions (e.g. UK CAA and EASA impact-energy studies).
- **ما تم تبسيطه / Simplified:** All energy goes into the impact, ignoring the contact area and which part crushes first.

### 100. المهمة كاملة: من الفكرة إلى الرحلة / The whole mission, from idea to flight
- **المعادلة / Equation:** `P = T^(3/2)/(FM·√(2ρA)) ; t = E·k/P ; R = V·t ; GSD = H·p/f`
- **المصدر / Source:** Combines momentum-theory hover power (Leishman section 2.3), battery energy, range from the power curve, and GSD from photogrammetry; each relation is documented in its own station.
- **ما تم تبسيطه / Simplified:** Still air and constant power, ignoring wind, heat and motor losses. This is a summary of the calculations, not a substitute for a test flight.

